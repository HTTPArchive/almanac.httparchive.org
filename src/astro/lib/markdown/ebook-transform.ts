import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';

export interface EbookTransformOptions {
  /** Chapter slug (e.g. "javascript"). */
  chapter: string;
  /** Numeric chapter number (e.g. 1). */
  chapterNumber: number | string;
  /** Language code (e.g. "en", "ja"). Defaults to "en". */
  lang?: string;
}

const simpleMarkdownProcessor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeStringify, { allowDangerousHtml: true });

/**
 * Convert simple inline Markdown to HTML and strip wrapping `<p>...</p>` tags.
 */
export function convertSimpleMarkdown(text: string | undefined | null): string {
  if (!text) return '';
  const input = String(text).replace(/&amp;/g, '&');
  const file = simpleMarkdownProcessor.processSync(input);
  let html = String(file).trim();
  // Preserve unescaped ampersands compatible with legacy Showdown output
  html = html.replace(/&#x26;|&amp;/g, '&');
  if (html.startsWith('<p>') && html.endsWith('</p>') && html.indexOf('<p>', 3) === -1) {
    html = html.slice(3, -4);
  }
  return html;
}

/**
 * Append `<span class="fn">URL</span>` after external HTTP(S) links
 * unless the link text already starts with `http`, `www`, or `@`.
 */
export function addFootnoteLinks(html: string): string {
  return html.replace(
    / href="(http[^"]*?)"([^>]*?)>((?!(?:www|http|@))[^<]*?)<\/a>/g,
    ' href="$1"$2>$3</a><span class="fn">$1</span>'
  );
}

/**
 * Rewrite rendered chapter HTML for ebook / PDF output.
 */
export function transformHtmlForEbook(html: string, options: EbookTransformOptions): string {
  const { chapter, chapterNumber, lang = 'en' } = options;
  let body = html;

  // Replace current chapter anchor links (e.g. #introduction -> #javascript-introduction)
  body = body.replace(/ href="#/g, ` href="#${chapter}-`);

  // Replace current chapter fig ids if not already prefixed with chapter number
  const figPrefix = `fig-${chapterNumber}-`;
  body = body.replace(/id="fig-([0-9]+)"/g, (match, num) =>
    match.startsWith(`id="${figPrefix}`) ? match : `id="fig-${chapterNumber}-${num}"`
  );
  body = body.replace(/id="fig-([0-9]+)-(caption|description)"/g, (match, num, suffix) =>
    `id="fig-${chapterNumber}-${num}-${suffix}"`
  );

  // Strip figure dropdowns if any remain
  body = body.replace(
    /<div class="figure-dropdown nav-dropdown">[\s\S]*?<\/ul>\s*<\/div>/g,
    ''
  );

  // Unwrap tables from <figure> (with or without .table-wrap) for PDF rendering
  body = body.replace(
    /<figure\s+(id="[^"]*?")>\s*<div class="table-wrap">\s*<div class="table-wrap-container">\s*<table([^>]*?)>/gi,
    '<table $1$2>'
  );
  body = body.replace(
    /<figure\s+(id="[^"]*?")>\s*<table([^>]*?)>/gi,
    '<table $1$2>'
  );
  body = body.replace(
    /<\/table>(?:\s*<\/div>\s*<\/div>)?\s*<figcaption[^>]*>([\s\S]*?)<\/figcaption>\s*<\/figure>/gi,
    '</table><p class="table-caption">$1</p>'
  );

  // Prefix heading IDs with chapter slug (e.g. <h2 id="intro"> -> <h2 id="javascript-intro">)
  body = body.replace(/<h([1-6]) id="/g, `<h$1 id="${chapter}-`);

  // Replace other chapter references with hash (e.g. ./other#fig-1 -> #other-fig-1)
  body = body.replace(/ href="\.\/([a-z0-9-]+)#/g, ' href="#$1-');

  // Fix self-chapter figure links that got prefixed with slug:
  // e.g. #javascript-fig-1 -> #fig-1-1, #javascript-fig-1-1 -> #fig-1-1
  body = body.replace(
    new RegExp(` href="#${chapter}-fig-${chapterNumber}-([0-9]+(?:-[a-z]+)?)"`, 'g'),
    ` href="#fig-${chapterNumber}-$1"`
  );
  body = body.replace(
    new RegExp(` href="#${chapter}-fig-([0-9]+)"`, 'g'),
    ` href="#fig-${chapterNumber}-$1"`
  );

  // Replace other chapter references to anchor link (e.g. ./javascript -> #javascript)
  body = body.replace(/ href="\.\//g, ' href="#');

  // Replace cross-year chapter references (e.g. ../2019/http -> https://almanac.httparchive.org/en/2019/http)
  body = body.replace(/ href="\.\.\//g, ` href="https://almanac.httparchive.org/${lang}/`);

  // External link footnotes
  body = addFootnoteLinks(body);

  // Replace relative /static/images hrefs with absolute URL
  body = body.replace(/ href="\/static\/images/g, ' href="https://almanac.httparchive.org/static/images');

  // Remove lazy-loading attributes for print/PDF rendering
  body = body.replace(/ loading="lazy"/g, '');

  return body;
}
