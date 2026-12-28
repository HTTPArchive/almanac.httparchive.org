import type { APIRoute } from 'astro';
import { getContentIndex } from '../lib/content-index.ts';

const SITE_ORIGIN = 'https://almanac.httparchive.org';

function formatLastMod(isoDate: string): string {
  return isoDate && isoDate.length >= 10 ? isoDate.slice(0, 10) : new Date().toISOString().slice(0, 10);
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = () => {
  const index = getContentIndex();
  const entries: Array<{ loc: string; lastmod: string }> = [];

  for (const year of index.getSupportedYears()) {
    for (const lang of index.getSupportedLanguagesForYear(year)) {
      const code = lang.code;
      entries.push({
        loc: `${SITE_ORIGIN}/${code}/${year}/`,
        lastmod: formatLastMod(index.getFileDateInfo(`templates/${code}/${year}/index.html`).date_modified),
      });
      entries.push({
        loc: `${SITE_ORIGIN}/${code}/${year}/contributors`,
        lastmod: formatLastMod(index.getFileDateInfo(`templates/${code}/${year}/contributors.html`).date_modified),
      });
      if (index.pageExists(code, year, 'methodology')) {
        entries.push({
          loc: `${SITE_ORIGIN}/${code}/${year}/methodology`,
          lastmod: formatLastMod(index.getFileDateInfo(`templates/${code}/${year}/methodology.html`).date_modified),
        });
      }
      entries.push({
        loc: `${SITE_ORIGIN}/${code}/${year}/table-of-contents`,
        lastmod: formatLastMod(index.getFileDateInfo(`templates/${code}/${year}/table_of_contents.html`).date_modified),
      });
    }
  }

  for (const ch of index.getAllChapterFiles()) {
    entries.push({
      loc: `${SITE_ORIGIN}/${ch.lang}/${ch.year}/${ch.slug}`,
      lastmod: formatLastMod(index.getFileDateInfo(`templates/${ch.lang}/${ch.year}/chapters/${ch.slug}.html`).date_modified),
    });
  }

  // Frozen 2020 AMP Web Stories
  const stories = ['content-distribution', 'content-publishing', 'page-content', 'user-experience'];
  for (const story of stories) {
    entries.push({
      loc: `${SITE_ORIGIN}/en/2020/stories/${story}`,
      lastmod: formatLastMod(index.getFileDateInfo(`templates/en/2020/stories/${story.replaceAll('-', '_')}.html`).date_modified),
    });
  }

  // Accessibility statements
  for (const lang of index.getAvailableLanguagesForLangPage('accessibility-statement')) {
    entries.push({
      loc: `${SITE_ORIGIN}/${lang.code}/accessibility-statement`,
      lastmod: formatLastMod(index.getFileDateInfo(`templates/${lang.code}/accessibility_statement.html`).date_modified),
    });
  }

  entries.sort((a, b) => a.loc.localeCompare(b.loc));

  const body = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${escapeXml(e.lastmod)}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'text/xml; charset=utf-8' },
  });
};
