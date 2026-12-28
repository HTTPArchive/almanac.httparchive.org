/**
 * Pure Node.js HTTP router replacing Flask/Gunicorn for almanac.httparchive.org.
 * Serves built static Astro output from dist/ with full parity for routes,
 * redirects, ebook query-param routing, CSP headers, caching, and path safety.
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { getSecurityHeaders } from './csp.mjs';
import {
  DEFAULT_DIST_DIR,
  convertOldImagePath,
  loadConfig,
  validateChapter,
  validateLangAndYear,
} from './validate.mjs';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ics': 'text/calendar; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_filter': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

const YEAR_PAGES = new Set(['table-of-contents', 'contributors', 'methodology', 'ebook']);
const NO_CACHE = 'no-store, no-cache, max-age=0';
const HTML_CACHE = 'public, max-age=600';
const STATIC_CACHE = 'public, max-age=10800';
const IMMUTABLE_CACHE = 'public, max-age=31536000, immutable';

const COMPRESSIBLE_MIME_TYPES = new Set([
  'text/html',
  'text/css',
  'application/javascript',
  'application/json',
  'application/xml',
  'text/xml',
  'application/atom+xml',
  'image/svg+xml',
]);
const MIN_COMPRESS_BYTES = 1024;
const MAX_CACHE_ENTRIES = 200;
const MAX_CACHE_BYTES = 32 * 1024 * 1024; // 32 MB
const BROTLI_OPTIONS = {
  params: {
    [zlib.constants.BROTLI_PARAM_QUALITY]: 4,
  },
};
const GZIP_OPTIONS = {
  level: 6,
};

/** @type {Map<string, Map<string, { filePath: string, size: number, mtimeMs: number, etag: string }>>} */
const distIndexCache = new Map();

/** @type {Map<string, Buffer>} */
const compressionCache = new Map();
let compressionCacheBytes = 0;

function makeEtag(size, mtimeMs) {
  return `W/"${size}-${Math.floor(mtimeMs)}"`;
}

function buildDistIndex(distDir) {
  const resolvedRoot = path.resolve(distDir);
  const existing = distIndexCache.get(resolvedRoot);
  if (existing) return existing;

  const index = new Map();
  const stack = [resolvedRoot];

  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile()) {
        try {
          const stat = fs.statSync(fullPath);
          index.set(fullPath, {
            filePath: fullPath,
            size: stat.size,
            mtimeMs: stat.mtimeMs,
            etag: makeEtag(stat.size, stat.mtimeMs),
          });
        } catch {
          // Ignore files removed during scan
        }
      }
    }
  }

  distIndexCache.set(resolvedRoot, index);
  return index;
}

function getFileMeta(filePath, fileIndex) {
  if (fileIndex) {
    const cached = fileIndex.get(filePath);
    if (cached) return cached;
  }
  try {
    const stat = fs.statSync(filePath);
    if (!stat.isFile()) return null;
    const meta = {
      filePath,
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      etag: makeEtag(stat.size, stat.mtimeMs),
    };
    if (fileIndex) {
      fileIndex.set(filePath, meta);
    }
    return meta;
  } catch {
    return null;
  }
}

function isCompressible(contentType, size) {
  if (size < MIN_COMPRESS_BYTES || !contentType) return false;
  const semi = contentType.indexOf(';');
  const baseType = (semi === -1 ? contentType : contentType.slice(0, semi)).trim().toLowerCase();
  return COMPRESSIBLE_MIME_TYPES.has(baseType);
}

function mergeVary(existing, token) {
  if (!existing) return token;
  const parts = existing
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  const lowerToken = token.toLowerCase();
  if (!parts.some((p) => p.toLowerCase() === lowerToken)) {
    parts.push(token);
  }
  return parts.join(', ');
}

function negotiateEncoding(acceptEncodingHeader) {
  if (!acceptEncodingHeader || typeof acceptEncodingHeader !== 'string') {
    return null;
  }
  let brQ = 0;
  let gzipQ = 0;
  for (const part of acceptEncodingHeader.split(',')) {
    const trimmed = part.trim().toLowerCase();
    if (!trimmed) continue;
    const [encoding, ...params] = trimmed.split(';');
    const name = encoding.trim();
    if (name !== 'br' && name !== 'gzip') continue;
    let q = 1;
    for (const param of params) {
      const kv = param.trim();
      if (kv.startsWith('q=')) {
        const parsed = Number.parseFloat(kv.slice(2));
        q = Number.isNaN(parsed) ? 0 : parsed;
      }
    }
    if (name === 'br') brQ = q;
    if (name === 'gzip') gzipQ = q;
  }
  if (brQ <= 0 && gzipQ <= 0) return null;
  // Prefer brotli on equal or higher quality
  if (brQ >= gzipQ && brQ > 0) return 'br';
  if (gzipQ > 0) return 'gzip';
  return null;
}

function etagMatches(ifNoneMatchHeader, etag) {
  if (!ifNoneMatchHeader || !etag) return false;
  const trimmed = ifNoneMatchHeader.trim();
  if (trimmed === '*') return true;
  const normalizeWeak = (tag) => {
    const t = tag.trim();
    return t.startsWith('W/') || t.startsWith('w/') ? t.slice(2) : t;
  };
  const target = normalizeWeak(etag);
  return trimmed.split(',').some((candidate) => normalizeWeak(candidate) === target);
}

function getCompressedBuffer(meta, encoding) {
  const key = `${meta.filePath}:${meta.mtimeMs}:${encoding}`;
  const cached = compressionCache.get(key);
  if (cached) {
    // Refresh LRU order
    compressionCache.delete(key);
    compressionCache.set(key, cached);
    return cached;
  }

  let raw;
  try {
    raw = fs.readFileSync(meta.filePath);
  } catch {
    return null;
  }

  const compressed =
    encoding === 'br'
      ? zlib.brotliCompressSync(raw, BROTLI_OPTIONS)
      : zlib.gzipSync(raw, GZIP_OPTIONS);

  if (compressed.length <= MAX_CACHE_BYTES) {
    while (
      compressionCache.size >= MAX_CACHE_ENTRIES ||
      compressionCacheBytes + compressed.length > MAX_CACHE_BYTES
    ) {
      const oldestKey = compressionCache.keys().next().value;
      if (oldestKey === undefined) break;
      const oldestBuf = compressionCache.get(oldestKey);
      compressionCache.delete(oldestKey);
      compressionCacheBytes -= oldestBuf.length;
    }
    compressionCache.set(key, compressed);
    compressionCacheBytes += compressed.length;
  }

  return compressed;
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function getCacheControl(urlPath, statusCode, contentType) {
  if (statusCode !== 200 && statusCode !== 304) {
    return NO_CACHE;
  }
  if (urlPath.startsWith('/static/fonts/') || urlPath.startsWith('/_astro/')) {
    return IMMUTABLE_CACHE;
  }
  if (urlPath.startsWith('/static/') || urlPath.startsWith('/pagefind/')) {
    return STATIC_CACHE;
  }
  if (contentType && contentType.startsWith('text/html')) {
    return HTML_CACHE;
  }
  return HTML_CACHE;
}

function safeResolve(distDir, relPath) {
  const resolvedRoot = path.resolve(distDir);
  const candidate = path.resolve(resolvedRoot, '.' + path.sep + relPath);
  if (candidate !== resolvedRoot && !candidate.startsWith(resolvedRoot + path.sep)) {
    return null;
  }
  return candidate;
}

function isFile(filePath, fileIndex) {
  return getFileMeta(filePath, fileIndex) !== null;
}

function resolvePageFile(distDir, relPath, fileIndex) {
  const indexCandidate = safeResolve(distDir, path.join(relPath, 'index.html'));
  if (indexCandidate && isFile(indexCandidate, fileIndex)) return indexCandidate;

  const exactCandidate = safeResolve(distDir, relPath);
  if (exactCandidate && isFile(exactCandidate, fileIndex)) return exactCandidate;

  const htmlCandidate = safeResolve(distDir, `${relPath}.html`);
  if (htmlCandidate && isFile(htmlCandidate, fileIndex)) return htmlCandidate;

  return null;
}

function sendRedirect(res, status, location, extraHeaders = {}) {
  const headers = {
    ...getSecurityHeaders('default'),
    'Cache-Control': NO_CACHE,
    Location: location,
    ...extraHeaders,
  };
  res.writeHead(status, headers);
  res.end();
}

function sendText(res, req, status, body, contentType = 'text/plain; charset=utf-8', routeType = 'default') {
  const buf = Buffer.from(body, 'utf8');
  const headers = {
    ...getSecurityHeaders(routeType),
    'Content-Type': contentType,
    'Content-Length': buf.length,
    'Cache-Control': status === 200 ? HTML_CACHE : NO_CACHE,
  };
  res.writeHead(status, headers);
  if (req.method === 'HEAD') {
    res.end();
  } else {
    res.end(buf);
  }
}

function sendFile(res, req, filePath, urlPath, options = {}) {
  const {
    status = 200,
    contentType = getMimeType(filePath),
    routeType = 'default',
    cacheControl = getCacheControl(urlPath, status, contentType),
    fileIndex = null,
  } = options;

  const meta = getFileMeta(filePath, fileIndex);
  if (!meta) {
    sendText(res, req, 404, 'Not Found');
    return;
  }

  const compressible = isCompressible(contentType, meta.size);
  const headers = {
    ...getSecurityHeaders(routeType),
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  };

  if (compressible || urlPath.startsWith('/static/') || urlPath.startsWith('/_astro/')) {
    headers.Vary = mergeVary(headers.Vary, 'Accept-Encoding');
  }

  if (status === 200) {
    headers.ETag = meta.etag;
    if (etagMatches(req.headers['if-none-match'], meta.etag)) {
      res.writeHead(304, headers);
      res.end();
      return;
    }
  }

  if (compressible) {
    const encoding = negotiateEncoding(req.headers['accept-encoding']);
    if (encoding) {
      const compressed = getCompressedBuffer(meta, encoding);
      if (compressed) {
        headers['Content-Encoding'] = encoding;
        headers['Content-Length'] = compressed.length;
        res.writeHead(status, headers);
        if (req.method === 'HEAD') {
          res.end();
        } else {
          res.end(compressed);
        }
        return;
      }
    }
  }

  headers['Content-Length'] = meta.size;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      sendText(res, req, 500, 'Internal Server Error');
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
}

function send404(res, req, lang, distDir, config, fileIndex) {
  const effectiveLang =
    lang &&
    Object.values(config.supportedLanguages).some((langs) => langs.includes(lang))
      ? lang
      : config.defaultLanguage;

  const lang404 = resolvePageFile(distDir, `${effectiveLang}/404`, fileIndex);
  const fallback404 = resolvePageFile(distDir, `${config.defaultLanguage}/404`, fileIndex);
  const file = lang404 || fallback404;

  if (file) {
    sendFile(res, req, file, req.url || '/', {
      status: 404,
      contentType: 'text/html; charset=utf-8',
      routeType: 'default',
      cacheControl: NO_CACHE,
      fileIndex,
    });
    return;
  }

  sendText(res, req, 404, 'Not Found');
}

function hasPathTraversal(rawPathname) {
  if (rawPathname.includes('\0') || rawPathname.includes('%00')) {
    return true;
  }
  const normalizedRaw = rawPathname.replaceAll('\\', '/');
  if (/(?:^|\/)\.\.(?:\/|$)/.test(normalizedRaw)) {
    return true;
  }
  let decoded;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return true;
  }
  const normalizedDecoded = decoded.replaceAll('\\', '/');
  return normalizedDecoded.includes('\0') || /(?:^|\/)\.\.(?:\/|$)/.test(normalizedDecoded);
}

function getAbsoluteOrigin(req) {
  const host = req.headers.host || '127.0.0.1:8080';
  return `http://${host}`;
}

function handleLegacyRedirects(pathname, res) {
  // /static/pdfs/<pdf> -> CDN
  const pdfMatch = pathname.match(/^\/static\/pdfs\/([^/]+)$/);
  if (pdfMatch) {
    sendRedirect(
      res,
      301,
      `https://cdn.httparchive.org/v1/static/almanac/ebooks/${pdfMatch[1]}`
    );
    return true;
  }

  // /static/images/<year>/<chapter>/favicon.ico -> /static/images/favicon.ico
  if (/^\/static\/images\/[^/]+\/[^/]+\/favicon\.ico$/.test(pathname)) {
    sendRedirect(res, 301, '/static/images/favicon.ico');
    return true;
  }

  // /static/images/20<yy>/http2/<img...> -> /static/images/20<yy>/http/<img...>
  const http2Match = pathname.match(/^\/static\/images\/20(\d{2})\/http2\/(.+)$/);
  if (http2Match) {
    sendRedirect(res, 301, `/static/images/20${http2Match[1]}/http/${http2Match[2]}`);
    return true;
  }

  // /static/images/2019/<dd>_<name>/<img...> -> converted slug
  const old2019Match = pathname.match(/^\/static\/images\/2019\/(\d{2})_([^/]+)\/(.+)$/);
  if (old2019Match) {
    const converted = convertOldImagePath(`${old2019Match[1]}_${old2019Match[2]}`);
    sendRedirect(res, 301, `/static/images/2019/${converted}/${old2019Match[3]}`);
    return true;
  }

  // /static/images/2019/(privacy|jamstack|capabilities)/<img...> -> /static/images/2020/$1/<img...>
  const oldHeroMatch = pathname.match(
    /^\/static\/images\/2019\/(privacy|jamstack|capabilities)\/(.+)$/
  );
  if (oldHeroMatch) {
    sendRedirect(res, 301, `/static/images/2020/${oldHeroMatch[1]}/${oldHeroMatch[2]}`);
    return true;
  }

  // /static/css/2019.css* -> /static/css/almanac.css
  if (/^\/static\/css\/2019\.css/.test(pathname)) {
    sendRedirect(res, 301, '/static/css/almanac.css');
    return true;
  }

  // /apple-touch* -> /static/images/apple-touch-icon.png
  if (/^\/apple-touch[^/]*\/?$/.test(pathname)) {
    sendRedirect(res, 301, '/static/images/apple-touch-icon.png');
    return true;
  }

  return false;
}

/**
 * Create a request handler bound to optional { distDir, config }.
 * @param {object} [options]
 * @param {string} [options.distDir]
 * @param {object} [options.config]
 */
export function createRequestHandler(options = {}) {
  const distDir = options.distDir ?? DEFAULT_DIST_DIR;
  const config = options.config ?? loadConfig(options);
  const fileIndex = buildDistIndex(distDir);

  return function requestHandler(req, res) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendText(res, req, 405, 'Method Not Allowed');
      return;
    }

    const rawUrl = req.url || '/';
    const qIndex = rawUrl.indexOf('?');
    const rawPathname = qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex);
    const rawSearch = qIndex === -1 ? '' : rawUrl.slice(qIndex);

    // Block path traversal on raw URL before URL normalization can collapse '..'
    if (hasPathTraversal(rawPathname)) {
      sendText(res, req, 403, 'Forbidden');
      return;
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl, getAbsoluteOrigin(req));
    } catch {
      sendText(res, req, 400, 'Bad Request');
      return;
    }

    const pathname = decodeURIComponent(parsedUrl.pathname);
    const search = rawSearch === '?' ? '' : rawSearch;
    const searchParams = parsedUrl.searchParams;

    // 1. Legacy 301 redirects
    if (handleLegacyRedirects(pathname, res)) {
      return;
    }

    // 2. Root-level static files
    if (pathname === '/robots.txt') {
      const file = safeResolve(distDir, 'robots.txt');
      if (file && isFile(file, fileIndex)) {
        sendFile(res, req, file, pathname, { fileIndex });
      } else {
        send404(res, req, null, distDir, config, fileIndex);
      }
      return;
    }

    if (pathname === '/favicon.ico') {
      const rootFavicon = safeResolve(distDir, 'favicon.ico');
      const staticFavicon = safeResolve(distDir, 'static/images/favicon.ico');
      const file =
        rootFavicon && isFile(rootFavicon, fileIndex)
          ? rootFavicon
          : staticFavicon && isFile(staticFavicon, fileIndex)
            ? staticFavicon
            : null;
      if (file) {
        sendFile(res, req, file, pathname, { fileIndex });
      } else {
        send404(res, req, null, distDir, config, fileIndex);
      }
      return;
    }

    if (pathname === '/sitemap.xml') {
      const file = safeResolve(distDir, 'sitemap.xml');
      if (file && isFile(file, fileIndex)) {
        sendFile(res, req, file, pathname, {
          contentType: 'text/xml; charset=utf-8',
          routeType: 'xml',
          fileIndex,
        });
      } else {
        send404(res, req, null, distDir, config, fileIndex);
      }
      return;
    }

    // 3. Static asset directories from dist/
    if (
      pathname.startsWith('/static/') ||
      pathname.startsWith('/_astro/') ||
      pathname.startsWith('/pagefind/')
    ) {
      const rel = pathname.slice(1);
      const file = safeResolve(distDir, rel);
      if (!file) {
        sendText(res, req, 403, 'Forbidden');
        return;
      }
      if (isFile(file, fileIndex)) {
        sendFile(res, req, file, pathname, { fileIndex });
      } else {
        send404(res, req, null, distDir, config, fileIndex);
      }
      return;
    }

    // 4. Root "/" -> Accept-Language negotiation -> 302 /<lang>/<DEFAULT_YEAR>/
    if (pathname === '/') {
      const result = validateLangAndYear(null, null, req.headers['accept-language'], config);
      sendRedirect(res, 302, `/${result.lang}/${result.year}/`, {
        Vary: 'Accept-Language',
      });
      return;
    }

    // 5. /<lang>/rss.xml
    const rssMatch = pathname.match(/^\/([^/]+)\/rss\.xml$/);
    if (rssMatch) {
      const langArg = rssMatch[1];
      const check = validateLangAndYear(langArg, null, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/rss.xml${search}`);
        return;
      }
      const file = safeResolve(distDir, `${check.lang}/rss.xml`);
      if (file && isFile(file, fileIndex)) {
        sendFile(res, req, file, pathname, {
          contentType: 'application/atom+xml; charset=utf-8',
          routeType: 'xml',
          fileIndex,
        });
      } else {
        send404(res, req, check.lang, distDir, config, fileIndex);
      }
      return;
    }

    // 6. /<lang>/search and /<lang>/accessibility-statement (prefer no trailing slash -> 301)
    const langPageMatch = pathname.match(/^\/([^/]+)\/(search|accessibility-statement)(\/?)$/);
    if (langPageMatch) {
      const [, langArg, page, trailingSlash] = langPageMatch;
      const check = validateLangAndYear(langArg, null, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/${page}${trailingSlash}${search}`);
        return;
      }
      if (trailingSlash === '/') {
        sendRedirect(res, 301, `/${check.lang}/${page}`);
        return;
      }
      const file = resolvePageFile(distDir, `${check.lang}/${page}`, fileIndex);
      if (file) {
        sendFile(res, req, file, pathname, {
          contentType: 'text/html; charset=utf-8',
          routeType: 'default',
          fileIndex,
        });
      } else {
        send404(res, req, check.lang, distDir, config, fileIndex);
      }
      return;
    }

    // 7. /<lang>/<year>/search[/] -> 301 /<lang>/search
    const searchYearMatch = pathname.match(/^\/([^/]+)\/([^/]+)\/search\/?$/);
    if (searchYearMatch) {
      const [, langArg, yearArg] = searchYearMatch;
      const check = validateLangAndYear(langArg, yearArg, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/${check.year}/search${search}`);
        return;
      }
      sendRedirect(res, 301, `/${check.lang}/search`);
      return;
    }

    // 8. Single segment without trailing slash (e.g. /en, /zz) -> 308 absolute URL with slash
    if (/^\/[^/]+$/.test(pathname)) {
      sendRedirect(res, 308, `${getAbsoluteOrigin(req)}${pathname}/`);
      return;
    }

    // 9. /<lang>/ -> validate/normalize lang, then 302 /<lang>/<DEFAULT_YEAR>/
    const langOnlyMatch = pathname.match(/^\/([^/]+)\/$/);
    if (langOnlyMatch) {
      const langArg = langOnlyMatch[1];
      const check = validateLangAndYear(langArg, null, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/${search}`);
        return;
      }
      sendRedirect(res, 302, `/${check.lang}/${check.year}/`);
      return;
    }

    // 10. Two segments without trailing slash (e.g. /base/methodology, /en/2019) -> 308 absolute URL
    if (/^\/[^/]+\/[^/]+$/.test(pathname)) {
      sendRedirect(res, 308, `${getAbsoluteOrigin(req)}${pathname}/`);
      return;
    }

    // 11. /<lang>/<year>/
    const homeMatch = pathname.match(/^\/([^/]+)\/([^/]+)\/$/);
    if (homeMatch) {
      const [, langArg, yearArg] = homeMatch;
      const check = validateLangAndYear(langArg, yearArg, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/${check.year}/${search}`);
        return;
      }
      const file = resolvePageFile(distDir, `${check.lang}/${check.year}`, fileIndex);
      if (file) {
        sendFile(res, req, file, pathname, {
          contentType: 'text/html; charset=utf-8',
          routeType: 'default',
          fileIndex,
        });
      } else {
        send404(res, req, check.lang, distDir, config, fileIndex);
      }
      return;
    }

    // 12. /<lang>/<year>/<rest...>
    const deepMatch = pathname.match(/^\/([^/]+)\/([^/]+)\/(.+)$/);
    if (deepMatch) {
      const [, langArg, yearArg, rest] = deepMatch;
      const check = validateLangAndYear(langArg, yearArg, undefined, config);
      if (!check.ok) {
        send404(res, req, langArg, distDir, config, fileIndex);
        return;
      }
      if (check.redirectLang) {
        sendRedirect(res, 302, `/${check.lang}/${check.year}/${rest}${search}`);
        return;
      }

      const { lang, year } = check;

      // 12a. Stories: /<lang>/<year>/stories/<story>
      const storyMatch = rest.match(/^stories\/([^/]+)$/);
      if (storyMatch) {
        const story = storyMatch[1];
        const file = resolvePageFile(distDir, `${lang}/${year}/stories/${story}`, fileIndex);
        if (file) {
          sendFile(res, req, file, pathname, {
            contentType: 'text/html; charset=utf-8',
            routeType: 'stories',
            fileIndex,
          });
          return;
        }
        const enFile = resolvePageFile(distDir, `${config.defaultLanguage}/${year}/stories/${story}`, fileIndex);
        if (lang !== config.defaultLanguage && enFile) {
          sendRedirect(res, 302, `/${config.defaultLanguage}/${year}/stories/${story}${search}`);
          return;
        }
        send404(res, req, lang, distDir, config, fileIndex);
        return;
      }

      // 12b. Embeds: /<lang>/<year>/embeds/<embed...>
      const embedMatch = rest.match(/^embeds\/(.+)$/);
      if (embedMatch) {
        const embed = embedMatch[1];
        const file = resolvePageFile(distDir, `${lang}/${year}/embeds/${embed}`, fileIndex);
        if (file) {
          sendFile(res, req, file, pathname, {
            contentType: 'text/html; charset=utf-8',
            routeType: 'embeds',
            fileIndex,
          });
          return;
        }
        const enFile = resolvePageFile(distDir, `${config.defaultLanguage}/${year}/embeds/${embed}`, fileIndex);
        if (lang !== config.defaultLanguage && enFile) {
          sendRedirect(res, 302, `/${config.defaultLanguage}/${year}/embeds/${embed}${search}`);
          return;
        }
        send404(res, req, lang, distDir, config, fileIndex);
        return;
      }

      // 12c. Static ebook variant routes: /<lang>/<year>/ebook/(print|printer|cover)
      const ebookVariantMatch = rest.match(/^ebook\/(print|printer|cover)(\/?)$/);
      if (ebookVariantMatch) {
        const [, variant, trailingSlash] = ebookVariantMatch;
        if (trailingSlash === '/') {
          sendRedirect(res, 302, `/${lang}/${year}/ebook/${variant}`);
          return;
        }
        const file = resolvePageFile(distDir, `${lang}/${year}/ebook/${variant}`, fileIndex);
        if (file) {
          sendFile(res, req, file, pathname, {
            contentType: 'text/html; charset=utf-8',
            routeType: 'default',
            fileIndex,
          });
          return;
        }
        const enFile = resolvePageFile(
          distDir,
          `${config.defaultLanguage}/${year}/ebook/${variant}`,
          fileIndex
        );
        if (lang !== config.defaultLanguage && enFile) {
          sendRedirect(res, 302, `/${config.defaultLanguage}/${year}/ebook/${variant}${search}`);
          return;
        }
        send404(res, req, lang, distDir, config, fileIndex);
        return;
      }

      // 12d. Known year pages: table-of-contents, contributors, methodology, ebook
      const pageSlashMatch = rest.match(/^([^/]+)(\/?)$/);
      if (pageSlashMatch && YEAR_PAGES.has(pageSlashMatch[1])) {
        const [, page, trailingSlash] = pageSlashMatch;
        if (trailingSlash === '/') {
          sendRedirect(res, 302, `/${lang}/${year}/${page}`);
          return;
        }

        // Ebook query-param routing (for PrinceXML)
        let targetRel = `${lang}/${year}/${page}`;
        let enRel = `${config.defaultLanguage}/${year}/${page}`;
        if (page === 'ebook') {
          if (searchParams.has('cover')) {
            targetRel = `${lang}/${year}/ebook/cover`;
            enRel = `${config.defaultLanguage}/${year}/ebook/cover`;
          } else if (searchParams.has('print') && searchParams.has('printer')) {
            targetRel = `${lang}/${year}/ebook/printer`;
            enRel = `${config.defaultLanguage}/${year}/ebook/printer`;
          } else if (searchParams.has('print')) {
            targetRel = `${lang}/${year}/ebook/print`;
            enRel = `${config.defaultLanguage}/${year}/ebook/print`;
          }
        }

        const file = resolvePageFile(distDir, targetRel, fileIndex);
        if (file) {
          sendFile(res, req, file, pathname, {
            contentType: 'text/html; charset=utf-8',
            routeType: 'default',
            fileIndex,
          });
          return;
        }

        const enFile = resolvePageFile(distDir, enRel, fileIndex);
        if (lang !== config.defaultLanguage && enFile) {
          sendRedirect(res, 302, `/${config.defaultLanguage}/${year}/${page}${search}`);
          return;
        }

        send404(res, req, lang, distDir, config, fileIndex);
        return;
      }

      // 12d. Chapters
      const chapterResult = validateChapter(rest, year, config);
      if (!chapterResult.ok) {
        if ('redirectChapter' in chapterResult) {
          sendRedirect(res, 302, `/${lang}/${year}/${chapterResult.redirectChapter}`);
          return;
        }
        send404(res, req, lang, distDir, config, fileIndex);
        return;
      }

      const chapter = chapterResult.chapter;
      const file = resolvePageFile(distDir, `${lang}/${year}/${chapter}`, fileIndex);
      if (file) {
        sendFile(res, req, file, pathname, {
          contentType: 'text/html; charset=utf-8',
          routeType: 'default',
          fileIndex,
        });
        return;
      }

      // Missing translation fallback to English
      const enFile = resolvePageFile(distDir, `${config.defaultLanguage}/${year}/${chapter}`, fileIndex);
      if (lang !== config.defaultLanguage && enFile) {
        sendRedirect(res, 302, `/${config.defaultLanguage}/${year}/${chapter}${search}`);
        return;
      }

      send404(res, req, lang, distDir, config, fileIndex);
      return;
    }

    // Fallback 404
    send404(res, req, null, distDir, config, fileIndex);
  };
}

const defaultHandler = createRequestHandler();

/**
 * Default request handler using the repository's dist/ and config/.
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 * @param {object} [options]
 */
export function handleRequest(req, res, options) {
  if (options) {
    return createRequestHandler(options)(req, res);
  }
  return defaultHandler(req, res);
}
