import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import zlib from 'node:zlib';
import { createServer } from '../index.mjs';
import {
  DEFAULT_YEAR,
  convertOldImagePath,
  loadConfig,
  parseAcceptLanguage,
  validateChapter,
  validateLangAndYear,
} from '../validate.mjs';

const config = loadConfig();

let server;
let baseUrl;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function get(path, headers = {}) {
  return fetch(`${baseUrl}${path}`, {
    redirect: 'manual',
    headers,
  });
}

function rawGet(rawPath, headers = {}) {
  const addr = server.address();
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: '127.0.0.1',
        port: addr.port,
        path: rawPath,
        method: 'GET',
        headers,
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () =>
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks),
          })
        );
      }
    );
    req.on('error', reject);
    req.end();
  });
}

async function assertRoute(path, expectedStatus, expectedLocation = undefined, headers = {}) {
  const res = await get(path, headers);
  assert.equal(
    res.status,
    expectedStatus,
    `Expected status ${expectedStatus} for ${path}, got ${res.status} (Location: ${res.headers.get('location')})`
  );
  if (expectedLocation !== undefined) {
    assert.equal(
      res.headers.get('location'),
      expectedLocation,
      `Expected Location ${expectedLocation} for ${path}, got ${res.headers.get('location')}`
    );
  }
  return res;
}

describe('config loading', () => {
  it('supports default year and known live years', () => {
    assert.ok(config.supportedYears.includes(DEFAULT_YEAR));
    assert.ok(config.supportedYears.includes('2019'));
    assert.ok(config.supportedYears.includes('2020'));
    assert.ok(!config.supportedYears.includes('2018'));
  });

  it('loads chapters for supported years', () => {
    assert.ok(config.supportedChapters['2019'].has('javascript'));
    assert.ok(!config.supportedChapters['2019'].has('random'));
  });

  it('loads languages for supported years', () => {
    assert.ok(config.supportedLanguages['2019'].includes('en'));
    assert.ok(!config.supportedLanguages['2019'].includes('random'));
  });
});

describe('parseAcceptLanguage', () => {
  const langs = ['en', 'ja'];

  it('returns default when header is missing or invalid', () => {
    assert.equal(parseAcceptLanguage(null, langs), 'en');
    assert.equal(parseAcceptLanguage('*', langs), 'en');
    assert.equal(parseAcceptLanguage('this is a test', langs), 'en');
    assert.equal(parseAcceptLanguage('de', langs), 'en');
    assert.equal(parseAcceptLanguage('de-DE, ko-KR', langs), 'en');
  });

  it('matches exact, locale, quality, and multiple codes', () => {
    assert.equal(parseAcceptLanguage('ja', langs), 'ja');
    assert.equal(parseAcceptLanguage('ja-JP', langs), 'ja');
    assert.equal(parseAcceptLanguage('ja-JP;q=0.5', langs), 'ja');
    assert.equal(parseAcceptLanguage('ja-JP;q=0.5,en,en-GB;q=0.5', langs), 'en');
    assert.equal(parseAcceptLanguage('ja-JP;q=0.5, en, en-GB;q=0.5', langs), 'en');
    assert.equal(parseAcceptLanguage('de-DE,ko-KR,ja-JP,en-GB;q=0.5', langs), 'ja');
  });
});

describe('validateLangAndYear', () => {
  it('validates supported, case-mismatched, region, and Chinese aliases', () => {
    assert.deepEqual(validateLangAndYear('en', '2019', null, config), {
      ok: true,
      lang: 'en',
      year: '2019',
      redirectLang: false,
    });
    assert.deepEqual(validateLangAndYear('EN', '2019', null, config), {
      ok: true,
      lang: 'en',
      year: '2019',
      redirectLang: true,
    });
    assert.deepEqual(validateLangAndYear('en-GB', '2019', null, config), {
      ok: true,
      lang: 'en',
      year: '2019',
      redirectLang: true,
    });
    assert.deepEqual(validateLangAndYear('zh-SG', '2019', null, config), {
      ok: true,
      lang: 'zh-CN',
      year: '2019',
      redirectLang: true,
    });
    assert.deepEqual(validateLangAndYear('zh-TW', '2019', null, config), {
      ok: true,
      lang: 'zh-TW',
      year: '2019',
      redirectLang: false,
    });
    assert.deepEqual(validateLangAndYear('zh-CHT', '2019', null, config), {
      ok: true,
      lang: 'zh-TW',
      year: '2019',
      redirectLang: true,
    });
    assert.deepEqual(validateLangAndYear('zh', '2019', null, config), {
      ok: true,
      lang: 'zh-CN',
      year: '2019',
      redirectLang: true,
    });
    assert.deepEqual(validateLangAndYear('en', null, null, config), {
      ok: true,
      lang: 'en',
      year: DEFAULT_YEAR,
      redirectLang: false,
    });
  });

  it('rejects unsupported years and languages', () => {
    assert.equal(validateLangAndYear('en', '2018', null, config).ok, false);
    assert.equal(validateLangAndYear('zz', '2019', null, config).ok, false);
  });
});

describe('validateChapter', () => {
  it('validates, lowercases, fixes typos, and handles future years', () => {
    assert.deepEqual(validateChapter('javascript', '2019', config), {
      ok: true,
      chapter: 'javascript',
    });
    assert.deepEqual(validateChapter('javascript', '2999', config), {
      ok: false,
      redirectChapter: '',
    });
    assert.equal(validateChapter('random', '2019', config).ok, false);
    assert.deepEqual(validateChapter('http-2', '2019', config), {
      ok: false,
      redirectChapter: 'http',
    });
    assert.deepEqual(validateChapter('http2', '2020', config), {
      ok: false,
      redirectChapter: 'http',
    });
    assert.deepEqual(validateChapter('Javascript', '2019', config), {
      ok: false,
      redirectChapter: 'javascript',
    });
    assert.deepEqual(validateChapter('JavaScript', '2019', config), {
      ok: false,
      redirectChapter: 'javascript',
    });
    assert.deepEqual(validateChapter('capabilities', '2020', config), {
      ok: true,
      chapter: 'capabilities',
    });
    assert.equal(validateChapter('capabilities', '2019', config).ok, false);
  });

  it('converts legacy 2019 image folders', () => {
    assert.equal(convertOldImagePath('02_CSS'), 'css');
    assert.equal(convertOldImagePath('05_Third_Parties'), 'third-parties');
    assert.equal(convertOldImagePath('18_HTTP_2'), 'http');
  });
});

describe('HTTP routes and redirects', () => {
  it('redirects root with Vary: Accept-Language', async () => {
    const res = await assertRoute('/', 302, `/en/${DEFAULT_YEAR}/`);
    assert.equal(res.headers.get('vary'), 'Accept-Language');
    assert.equal(res.headers.get('cache-control'), 'no-store, no-cache, max-age=0');

    const jaRes = await assertRoute('/', 302, `/ja/${DEFAULT_YEAR}/`, {
      'Accept-Language': 'ja,en;q=0.5',
    });
    assert.equal(jaRes.headers.get('vary'), 'Accept-Language');

    const jaJpRes = await assertRoute('/', 302, `/ja/${DEFAULT_YEAR}/`, {
      'Accept-Language': 'ja-JP,ko-KR;q=0.5',
    });
    assert.equal(jaJpRes.headers.get('vary'), 'Accept-Language');
  });

  it('serves home pages and language redirects', async () => {
    const home = await assertRoute('/en/2019/', 200);
    assert.equal(home.headers.get('cache-control'), 'public, max-age=600');
    assert.equal(home.headers.get('content-type'), 'text/html; charset=utf-8');

    await assertRoute('/en/', 302, `/en/${DEFAULT_YEAR}/`);
    await assertRoute('/en', 308, `${baseUrl}/en/`);
    await assertRoute('/zz', 308, `${baseUrl}/zz/`);
    await assertRoute('/zh/', 302, '/zh-CN/');
    await assertRoute('/zh-HANT/', 302, '/zh-TW/');
    await assertRoute('/zh-CHT/', 302, '/zh-TW/');
    await assertRoute('/zh-hans/', 302, '/zh-CN/');
    await assertRoute('/en-GB/', 302, '/en/');
    await assertRoute('/EN/', 302, '/en/');
  });

  it('returns 404 for invalid langs, years, and base paths', async () => {
    await assertRoute('/en/random/', 404);
    await assertRoute('/random/', 404);
    await assertRoute('/random/random/', 404);
    await assertRoute('/random/2019/', 404);
    await assertRoute('/zz/', 404);
    await assertRoute('/zz/2018/', 404);
    await assertRoute('/en/2018/', 404);
    await assertRoute('/base/', 404);
    await assertRoute('/base/methodology', 308, `${baseUrl}/base/methodology/`);
    await assertRoute('/base/methodology/', 404);
    await assertRoute('/base/2019/methodology/', 404);
    await assertRoute('/base/rss.xml', 404);
  });

  it('serves year pages and handles trailing slashes', async () => {
    await assertRoute('/en/2019/table-of-contents', 200);
    await assertRoute('/en/2019/table-of-contents/', 302, '/en/2019/table-of-contents');
    await assertRoute(`/en/${DEFAULT_YEAR}/table-of-contents`, 200);
    await assertRoute('/en/2019/contributors', 200);
    await assertRoute('/en/2019/contributors/', 302, '/en/2019/contributors');
    await assertRoute(`/en/${DEFAULT_YEAR}/contributors`, 200);
    await assertRoute('/en/2019/methodology', 200);
    await assertRoute('/EN/2019/methodology', 302, '/en/2019/methodology');
    await assertRoute(`/en/${DEFAULT_YEAR}/methodology`, 200);
  });

  it('serves search and accessibility-statement with 301 trailing slash redirects', async () => {
    await assertRoute('/en/accessibility-statement', 200);
    await assertRoute('/en/accessibility-statement/', 301, '/en/accessibility-statement');

    const search = await assertRoute('/en/search', 200);
    const csp = search.headers.get('content-security-policy');
    const cspTokenSet = new Set(csp.split(/[\s;]+/));
    assert.ok(cspTokenSet.has("'wasm-unsafe-eval'"), 'search CSP must allow wasm-unsafe-eval');
    assert.ok(!cspTokenSet.has('cse.google.com'), 'search CSP must not include legacy Google CSE');
    assert.equal(search.headers.get('x-frame-options'), 'SAMEORIGIN');

    await assertRoute('/en/search/', 301, '/en/search');
    await assertRoute('/en/2020/search', 301, '/en/search');
    await assertRoute('/en/2020/search/', 301, '/en/search');
  });

  it('serves chapters, redirects typos/slashes/untranslated, and returns localized 404', async () => {
    await assertRoute('/en/2019/css', 200);
    await assertRoute('/en/2019/css/', 302, '/en/2019/css');
    await assertRoute('/en/2019/CSS', 302, '/en/2019/css');
    await assertRoute('/en/2019/http-2', 302, '/en/2019/http');
    await assertRoute('/en/2019/random', 404);
    await assertRoute('/nl/2019/http', 302, '/en/2019/http');
    await assertRoute('/nl/2019/http?queryparam', 302, '/en/2019/http?queryparam');

    const notFound = await assertRoute('/en/2019/random', 404);
    assert.equal(notFound.headers.get('cache-control'), 'no-store, no-cache, max-age=0');
    const body = await notFound.text();
    assert.ok(body.length > 0);
  });

  it('routes ebook query params and static variant paths to built variants', async () => {
    const base = await assertRoute('/en/2025/ebook', 200);
    const cover = await assertRoute('/en/2025/ebook?cover', 200);
    const print = await assertRoute('/en/2025/ebook?print', 200);
    const printer = await assertRoute('/en/2025/ebook?print&printer', 200);

    await assertRoute('/en/2025/ebook/cover', 200);
    await assertRoute('/en/2025/ebook/print', 200);
    await assertRoute('/en/2025/ebook/printer', 200);
    await assertRoute('/en/2025/ebook/print/', 302, '/en/2025/ebook/print');

    const [baseLen, coverLen, printLen, printerLen] = await Promise.all([
      (await base.text()).length,
      (await cover.text()).length,
      (await print.text()).length,
      (await printer.text()).length,
    ]);
    assert.ok(baseLen > 0 && coverLen > 0 && printLen > 0 && printerLen > 0);
    assert.notEqual(coverLen, baseLen);
    assert.notEqual(printLen, baseLen);
    assert.notEqual(printerLen, printLen);
  });

  it('serves sitemap, rss, robots, and favicon with proper headers', async () => {
    const sitemap = await assertRoute('/sitemap.xml', 200);
    assert.match(sitemap.headers.get('content-type'), /text\/xml/);
    assert.ok(sitemap.headers.get('content-security-policy').includes("style-src 'unsafe-inline'"));

    const rss = await assertRoute('/en/rss.xml', 200);
    assert.match(rss.headers.get('content-type'), /application\/atom\+xml/);

    await assertRoute('/robots.txt', 200);
    await assertRoute('/favicon.ico', 200);
  });

  it('serves stories and embeds with route-specific CSP', async () => {
    const story = await assertRoute('/en/2020/stories/page-content', 200);
    assert.equal(story.headers.get('x-frame-options'), null);
    assert.ok(story.headers.get('content-security-policy').includes('frame-ancestors *'));

    const embed = await assertRoute('/en/2022/embeds/structured-data-sankey', 200);
    const embedCspTokens = new Set(embed.headers.get('content-security-policy').split(/[\s;]+/));
    assert.ok(embedCspTokens.has('www.gstatic.com'));
  });

  it('handles legacy 301 redirects', async () => {
    await assertRoute('/apple-touch-icon.png', 301, '/static/images/apple-touch-icon.png');
    await assertRoute('/apple-touch-icon.png/', 301, '/static/images/apple-touch-icon.png');
    await assertRoute('/static/images/2021/css/favicon.ico', 301, '/static/images/favicon.ico');
    await assertRoute(
      '/static/images/2019/02_CSS/random.png',
      301,
      '/static/images/2019/css/random.png'
    );
    await assertRoute(
      '/static/images/2020/http2/random.png',
      301,
      '/static/images/2020/http/random.png'
    );
    await assertRoute(
      '/static/images/2019/jamstack/random.png',
      301,
      '/static/images/2020/jamstack/random.png'
    );
    await assertRoute(
      '/static/pdfs/web_almanac_2019_en_cover_A5.pdf',
      301,
      'https://cdn.httparchive.org/v1/static/almanac/ebooks/web_almanac_2019_en_cover_A5.pdf'
    );
    await assertRoute('/static/css/2019.css?v=123', 301, '/static/css/almanac.css');
  });

  it('sets proper Cache-Control and security headers on static assets', async () => {
    const font = await assertRoute('/static/fonts/Poppins-Bold.woff2', 200);
    assert.equal(font.headers.get('cache-control'), 'public, max-age=31536000, immutable');
    assert.equal(font.headers.get('content-type'), 'font/woff2');
    assert.equal(font.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(font.headers.get('strict-transport-security').includes('max-age=31556926'));
    assert.ok(font.headers.get('permissions-policy').includes('camera=()'));

    const js = await assertRoute('/static/js/web-vitals.js', 200);
    assert.equal(js.headers.get('cache-control'), 'public, max-age=10800');
    assert.equal(js.headers.get('content-type'), 'application/javascript; charset=utf-8');

    await assertRoute('/static/js/web-vitals.js?v=1234', 200);
  });

  it('blocks path traversal attempts with 403', async () => {
    const r1 = await rawGet('/static/../../package.json');
    assert.equal(r1.status, 403);

    const r2 = await rawGet('/static/%2e%2e/%2e%2e/package.json');
    assert.equal(r2.status, 403);

    const r3 = await rawGet('/../package.json');
    assert.equal(r3.status, 403);
  });

  it('emits weak ETag and returns 304 Not Modified on If-None-Match', async () => {
    const first = await rawGet('/en/2019/css', { 'Accept-Encoding': 'identity' });
    assert.equal(first.status, 200);
    const etag = first.headers.etag;
    assert.match(etag, /^W\/"\d+-\d+"$/);
    assert.ok(first.body.length > 0);

    const notModified = await rawGet('/en/2019/css', { 'If-None-Match': etag });
    assert.equal(notModified.status, 304);
    assert.equal(notModified.body.length, 0);
    assert.equal(notModified.headers.etag, etag);
    assert.equal(notModified.headers['cache-control'], 'public, max-age=600');
    assert.equal(notModified.headers['x-content-type-options'], 'nosniff');
    assert.match(notModified.headers.vary, /Accept-Encoding/i);

    const mismatch = await rawGet('/en/2019/css', { 'If-None-Match': 'W/"0-0"' });
    assert.equal(mismatch.status, 200);
    assert.ok(mismatch.body.length > 0);
  });

  it('compresses compressible assets with brotli and gzip and sets Vary: Accept-Encoding', async () => {
    const identity = await rawGet('/en/2019/css', { 'Accept-Encoding': 'identity' });
    assert.equal(identity.status, 200);
    assert.equal(identity.headers['content-encoding'], undefined);
    assert.match(identity.headers.vary, /Accept-Encoding/i);

    const br = await rawGet('/en/2019/css', { 'Accept-Encoding': 'br' });
    assert.equal(br.status, 200);
    assert.equal(br.headers['content-encoding'], 'br');
    assert.equal(Number(br.headers['content-length']), br.body.length);
    assert.match(br.headers.vary, /Accept-Encoding/i);
    assert.ok(br.body.length < identity.body.length);
    assert.deepEqual(zlib.brotliDecompressSync(br.body), identity.body);

    const gzip = await rawGet('/en/2019/css', { 'Accept-Encoding': 'gzip' });
    assert.equal(gzip.status, 200);
    assert.equal(gzip.headers['content-encoding'], 'gzip');
    assert.equal(Number(gzip.headers['content-length']), gzip.body.length);
    assert.match(gzip.headers.vary, /Accept-Encoding/i);
    assert.ok(gzip.body.length < identity.body.length);
    assert.deepEqual(zlib.gunzipSync(gzip.body), identity.body);

    const both = await rawGet('/en/2019/css', { 'Accept-Encoding': 'gzip, br' });
    assert.equal(both.status, 200);
    assert.equal(both.headers['content-encoding'], 'br');

    // Already-compressed font assets must not be double-compressed
    const font = await rawGet('/static/fonts/Poppins-Bold.woff2', {
      'Accept-Encoding': 'br, gzip',
    });
    assert.equal(font.status, 200);
    assert.equal(font.headers['content-encoding'], undefined);
  });
});
