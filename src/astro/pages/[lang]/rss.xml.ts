import type { APIRoute, GetStaticPaths } from 'astro';
import { getContentIndex, readChapterMarkdown } from '../../lib/content-index.ts';
import { parseFrontmatter } from '../../lib/markdown/index.ts';
import { getLocalizedChapterTitle, t } from '../../lib/i18n.ts';

const SITE_ORIGIN = 'https://almanac.httparchive.org';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const getStaticPaths: GetStaticPaths = () => {
  const index = getContentIndex();
  return index.getAvailableLanguagesForLangPage('rss').map((lang) => ({
    params: { lang: lang.code },
  }));
};

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang || 'en';
  const index = getContentIndex();
  const org = t(lang, 'organization') || 'The Web Almanac';

  const entries: Array<{
    title: string;
    link: string;
    summary: string;
    published: string;
    updated: string;
    authors: string[];
  }> = [];

  let latestUpdated = '2019-11-11T00:00:00.000Z';

  for (const year of index.getSupportedYears()) {
    const yearConfig = index.getYearConfig(year);
    if (!yearConfig) continue;
    const contributors = yearConfig.contributors;

    for (const part of yearConfig.outline) {
      for (const ch of part.chapters) {
        if (ch.todo) continue;
        const chLang = index.chapterExists(lang, year, ch.slug) ? lang : 'en';
        const md = readChapterMarkdown(chLang, year, ch.slug);
        if (!md) continue;
        const { rawMetadata } = parseFrontmatter(md);
        const metadata = rawMetadata as Record<string, unknown>;
        const dateInfo = index.getFileDateInfo(`templates/${chLang}/${year}/chapters/${ch.slug}.html`);
        if (dateInfo.date_modified > latestUpdated) {
          latestUpdated = dateInfo.date_modified;
        }
        const chTitle = getLocalizedChapterTitle(chLang, ch.slug, year) || String(metadata.title || ch.title);
        const rawAuthors = Array.isArray(metadata.authors)
          ? metadata.authors.map(String)
          : typeof metadata.authors === 'string'
            ? metadata.authors.replace(/^\[|\]$/g, '').split(',').map((s) => s.trim()).filter(Boolean)
            : [];
        const authorNames = rawAuthors.map((id) => contributors[id]?.name ?? id);
        entries.push({
          title: `${chTitle} (${year})`,
          link: `${SITE_ORIGIN}/${chLang}/${year}/${ch.slug}`,
          summary: String(metadata.description ?? ''),
          published: dateInfo.date_published,
          updated: dateInfo.date_modified,
          authors: authorNames,
        });
      }
    }
  }

  const entriesXml = entries
    .map((entry) => {
      const authorsXml = entry.authors
        .map((name) => `    <author>\n      <name>${escapeXml(name)}</name>\n    </author>`)
        .join('\n');
      return `  <entry>
    <title>${escapeXml(entry.title)}</title>
    <link href="${escapeXml(entry.link)}" />
    <summary>${escapeXml(entry.summary)}</summary>
    <id>${escapeXml(entry.link)}</id>
    <published>${escapeXml(entry.published)}</published>
    <updated>${escapeXml(entry.updated)}</updated>
${authorsXml}
  </entry>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(org)}</title>
  <link rel="alternate" type="text/html" href="${SITE_ORIGIN}/${lang}/" />
  <updated>${escapeXml(latestUpdated)}</updated>
  <link href="${SITE_ORIGIN}/${lang}/rss.xml" rel="self" type="application/rss+xml" />
  <id>${SITE_ORIGIN}/${lang}/rss.xml</id>
${entriesXml}
</feed>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
  });
};
