import type { FigureLinkProps, FigureMarkupProps } from '../types.ts';

export type MacroName = 'figure_markup' | 'figure_link' | 'swatch';

export interface ParsedMacroCall {
  name: MacroName;
  args: Array<string | number | boolean | undefined>;
  kwargs: Record<string, string | number | boolean | undefined>;
  raw: string;
  start: number;
  end: number;
}

export interface MacroRenderContext {
  year: string;
  chapter: string;
  chapterNumber: number | string;
  resultsUrl?: string;
  ebook?: boolean;
  /** Localized label lookup. */
  t: (key: string) => string;
  /** Converts inline Markdown inside captions / descriptions when needed. */
  convertInlineMarkdown?: (text: string) => string;
}

const SUPPORTED_MACROS = new Set<string>(['figure_markup', 'figure_link', 'swatch']);

export function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function stripTags(html: string): string {
  let result = html;
  let prev: string;
  do {
    prev = result;
    result = result.replace(/<[^>]*>/g, '');
  } while (result !== prev);
  return result.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Unescape string literals found inside Jinja macro arguments.
 */
function unescapeString(raw: string, quote: string): string {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '\\' && i + 1 < raw.length) {
      const next = raw[i + 1];
      if (next === quote || next === '\\' || next === '"' || next === "'") {
        out += next;
        i++;
      } else if (next === 'n') {
        out += '\n';
        i++;
      } else if (next === 'r') {
        out += '\r';
        i++;
      } else if (next === 't') {
        out += '\t';
        i++;
      } else {
        out += next;
        i++;
      }
    } else {
      out += ch;
    }
  }
  return out;
}

function parseScalar(raw: string): string | number | boolean | undefined {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'None' || trimmed === 'null' || trimmed === 'undefined') {
    return undefined;
  }
  if (trimmed === 'true' || trimmed === 'True') return true;
  if (trimmed === 'false' || trimmed === 'False') return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

/**
 * Decode common HTML entities that Showdown/Rehype might have introduced
 * around macro delimiters inside raw text nodes (e.g. `&quot;`, `&#39;`, `&#x27;`, `&amp;`).
 */
function normalizeArgInput(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

/**
 * Parse comma-separated positional and keyword arguments inside a macro call `(...)`.
 */
export function parseMacroArgs(argString: string): {
  args: Array<string | number | boolean | undefined>;
  kwargs: Record<string, string | number | boolean | undefined>;
} {
  const args: Array<string | number | boolean | undefined> = [];
  const kwargs: Record<string, string | number | boolean | undefined> = {};

  const s = argString;
  let i = 0;
  const len = s.length;

  const skipWs = () => {
    while (i < len && /[\s,]/.test(s[i])) i++;
  };

  const readQuotedString = (quote: string): string => {
    // Handle Python/Jinja triple-quoted strings just in case
    if (s[i] === quote && s[i + 1] === quote && s[i + 2] === quote) {
      i += 3;
      const start = i;
      const delim = quote.repeat(3);
      while (i < len && !s.startsWith(delim, i)) {
        if (s[i] === '\\' && i + 1 < len) i += 2;
        else i++;
      }
      const value = unescapeString(s.slice(start, i), quote);
      if (s.startsWith(delim, i)) i += 3;
      return value;
    }

    i++; // consume opening quote
    const start = i;
    while (i < len) {
      const ch = s[i];
      if (ch === '\\' && i + 1 < len) {
        i += 2;
        continue;
      }
      if (ch === quote) {
        break;
      }
      i++;
    }
    const value = unescapeString(s.slice(start, i), quote);
    if (s[i] === quote) i++; // consume closing quote
    return value;
  };

  const readValue = (): string | number | boolean | undefined => {
    while (i < len && /\s/.test(s[i])) i++;
    if (i >= len) return undefined;

    if (s[i] === '"' || s[i] === "'") {
      // Support adjacent concatenated string literals (rare Jinja pattern)
      let combined = readQuotedString(s[i]);
      while (i < len) {
        let j = i;
        while (j < len && /\s/.test(s[j])) j++;
        if (s[j] === '"' || s[j] === "'") {
          i = j;
          combined += readQuotedString(s[i]);
        } else {
          break;
        }
      }
      return combined;
    }

    const start = i;
    let depth = 0;
    while (i < len) {
      const ch = s[i];
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if (ch === ')' || ch === ']' || ch === '}') {
        if (depth > 0) depth--;
        else break;
      } else if (ch === ',' && depth === 0) {
        break;
      }
      i++;
    }
    return parseScalar(s.slice(start, i));
  };

  while (i < len) {
    skipWs();
    if (i >= len) break;

    // Check if this starts with `key=`
    const remaining = s.slice(i);
    const keyMatch = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*/.exec(remaining);
    if (keyMatch) {
      const key = keyMatch[1];
      i += keyMatch[0].length;
      const val = readValue();
      kwargs[key] = val;
    } else {
      const val = readValue();
      if (val !== undefined) {
        args.push(val);
      }
    }
  }

  return { args, kwargs };
}

/**
 * Scan input text and locate all supported Jinja macro calls `{{ name(...) }}`,
 * properly skipping quotes and nested braces/parentheses.
 */
export function findMacros(input: string): ParsedMacroCall[] {
  const results: ParsedMacroCall[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    const openIdx = input.indexOf('{{', i);
    if (openIdx === -1) break;

    let j = openIdx + 2;
    while (j < len && /\s/.test(input[j])) j++;

    const nameStart = j;
    while (j < len && /[a-zA-Z0-9_]/.test(input[j])) j++;
    const name = input.slice(nameStart, j);

    if (!SUPPORTED_MACROS.has(name)) {
      i = openIdx + 2;
      continue;
    }

    while (j < len && /\s/.test(input[j])) j++;
    if (input[j] !== '(') {
      i = openIdx + 2;
      continue;
    }

    const argsStart = j + 1;
    j++; // consume '('
    let parenDepth = 1;
    let inQuote: string | null = null;
    let isTriple = false;

    while (j < len && parenDepth > 0) {
      const ch = input[j];
      if (inQuote) {
        if (ch === '\\' && j + 1 < len) {
          j += 2;
          continue;
        }
        if (isTriple) {
          if (input.startsWith(inQuote.repeat(3), j)) {
            inQuote = null;
            isTriple = false;
            j += 3;
            continue;
          }
        } else if (ch === inQuote) {
          inQuote = null;
        }
        j++;
        continue;
      }

      if (ch === '"' || ch === "'") {
        if (input[j + 1] === ch && input[j + 2] === ch) {
          inQuote = ch;
          isTriple = true;
          j += 3;
          continue;
        }
        inQuote = ch;
        isTriple = false;
        j++;
        continue;
      }

      if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth--;
      j++;
    }

    if (parenDepth !== 0) {
      i = openIdx + 2;
      continue;
    }

    const argsEnd = j - 1;
    while (j < len && /\s/.test(input[j])) j++;
    if (!input.startsWith('}}', j)) {
      i = openIdx + 2;
      continue;
    }

    const endIdx = j + 2;
    const rawArgString = input.slice(argsStart, argsEnd);
    const { args, kwargs } = parseMacroArgs(rawArgString);

    results.push({
      name: name as MacroName,
      args,
      kwargs,
      raw: input.slice(openIdx, endIdx),
      start: openIdx,
      end: endIdx,
    });

    i = endIdx;
  }

  return results;
}

/**
 * Convenience helper for replacing all supported macros in a string using a callback.
 */
export function replaceMacros(
  input: string,
  replacer: (call: ParsedMacroCall) => string
): string {
  const calls = findMacros(input);
  if (calls.length === 0) return input;

  let out = '';
  let lastEnd = 0;
  for (const call of calls) {
    out += input.slice(lastEnd, call.start);
    out += replacer(call);
    lastEnd = call.end;
  }
  out += input.slice(lastEnd);
  return out;
}

/**
 * Also supports parsing a single macro call directly (with HTML entity normalization
 * for cases where a macro came through rehype/HTML serialization).
 */
export function parseSingleMacro(raw: string): ParsedMacroCall | null {
  const normalized = normalizeArgInput(raw);
  const calls = findMacros(normalized);
  return calls.length > 0 ? calls[0] : null;
}

export function resolveFigureId(ctx: MacroRenderContext, id: number): string {
  return `${ctx.chapterNumber}.${id}`;
}

export function resolveAssetPath(
  asset: string | undefined,
  year: string,
  chapter: string,
  prefixCheck: 'https://' | 'https'
): string {
  if (!asset) return '';
  if (asset.startsWith('/') || asset.startsWith(prefixCheck) || asset.startsWith('http://')) {
    return asset;
  }
  return `/static/images/${year}/${chapter}/${asset}`;
}

function formatLabel(
  t: (key: string) => string,
  key: string,
  fallback: string,
  figureId: string
): string {
  const template = t(key);
  if (template && template !== key) {
    return template
      .replace(/\{figureId\}/g, figureId)
      .replace(/\{figure_id\}/g, figureId)
      .replace(/\{id\}/g, figureId);
  }
  return fallback;
}

export function renderFigureDropdown(
  ctx: MacroRenderContext,
  opts: { sheets_gid?: string; sql_file?: string; image?: string },
  anchor?: string
): string {
  const sheetsGid = opts.sheets_gid ?? '';
  const sqlFile = opts.sql_file ?? '';
  const image = opts.image ?? '';

  if (!sheetsGid && !sqlFile && !image) return '';

  const exploreLabel = ctx.t('explore_the_results') || 'Explore the results';
  const dataLabel = ctx.t('figure_data') || 'View data';
  const sqlLabel = ctx.t('figure_sql') || 'View query';
  const imageLabel = ctx.t('figure_image') || 'View image';
  const popoverId = anchor
    ? (anchor.startsWith('fig-') ? `${anchor}-dropdown-popover` : `fig-${anchor}-dropdown-popover`)
    : `fig-${ctx.chapterNumber}-dropdown-popover`;

  const items: string[] = [];

  if (sheetsGid) {
    const href = sheetsGid.startsWith('https')
      ? sheetsGid
      : `${ctx.resultsUrl ?? ''}#gid=${sheetsGid}`;
    items.push(`      <li>\n        <a href="${escapeAttr(href)}">${dataLabel}</a>\n      </li>`);
  }

  if (sqlFile) {
    const href = `https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/${ctx.year}/${ctx.chapter}/${sqlFile}`;
    items.push(`      <li>\n        <a href="${escapeAttr(href)}">${sqlLabel}</a>\n      </li>`);
  }

  if (image) {
    items.push(`      <li>\n        <a href="${escapeAttr(image)}">${imageLabel}</a>\n      </li>`);
  }

  return (
    `<div class="figure-dropdown nav-dropdown">\n` +
    `    <button type="button" class="nav-dropdown-btn" popovertarget="${escapeAttr(popoverId)}" title="${escapeAttr(exploreLabel)}">\n` +
    `      <span class="visually-hidden">${exploreLabel}</span>\n` +
    `      <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">\n` +
    `        <path fill-rule="evenodd" d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />\n` +
    `      </svg>\n` +
    `    </button>\n` +
    `    <ul id="${escapeAttr(popoverId)}" popover="auto" class="figure-dropdown-list nav-dropdown-list floating-card">\n` +
    `${items.join('\n')}\n` +
    `    </ul>\n` +
    `  </div>`
  );
}

export function renderFigureLink(props: FigureLinkProps, ctx: MacroRenderContext): string {
  const ebook = Boolean(props.ebook ?? ctx.ebook);
  const figureId = resolveFigureId(ctx, props.id);
  const href = ebook ? `#fig-${ctx.chapterNumber}-${props.id}` : `#fig-${props.id}`;
  const figLabel = formatLabel(ctx.t, 'figure_text', `Figure ${figureId}.`, figureId);
  const rawCaption = props.caption ?? '';
  const caption = ctx.convertInlineMarkdown ? ctx.convertInlineMarkdown(rawCaption) : rawCaption;

  return `<a href="${escapeAttr(href)}" class="anchor-link">${figLabel}</a> ${caption}`;
}

export function renderFigureMarkup(props: FigureMarkupProps, ctx: MacroRenderContext): string {
  const ebook = Boolean(props.ebook ?? ctx.ebook);
  const id = props.id;
  const figureId = resolveFigureId(ctx, id);
  const anchor = ebook ? `fig-${ctx.chapterNumber}-${id}` : `fig-${id}`;

  const image = resolveAssetPath(props.image, ctx.year, ctx.chapter, 'https://');
  const gif = resolveAssetPath(props.gif, ctx.year, ctx.chapter, 'https');
  const video = props.video ?? '';
  const iframe = props.iframe ?? '';
  const chartUrl = props.chart_url ?? '';
  const sheetsGid = props.sheets_gid ?? '';
  const sqlFile = props.sql_file ?? '';
  const content = props.content ?? '';
  const classes = props.classes ?? '';
  const rawCaption = props.caption ?? '';
  const rawDescription = props.description ?? '';
  const description = ctx.convertInlineMarkdown
    ? ctx.convertInlineMarkdown(rawDescription)
    : rawDescription;

  const width = props.width ?? 600;
  const height = props.height ?? 371;
  const videoWidth = props.video_width ?? width;
  const videoHeight = props.video_height ?? height;
  const gifWidth = props.gif_width ?? width;
  const gifHeight = props.gif_height ?? height;
  const dataWidth = props.data_width ?? width;
  const dataHeight = props.data_height ?? height;

  let link = props.link ?? '';
  if (!link && video) {
    link = video;
  } else if (!link) {
    link = image;
  }
  if (ebook && link.startsWith('/')) {
    link = `https://almanac.httparchive.org${link}`;
  }

  const altSource =
    props.alt !== undefined
      ? props.alt
      : ctx.convertInlineMarkdown
        ? ctx.convertInlineMarkdown(rawCaption)
        : rawCaption;
  const altText = escapeAttr(stripTags(altSource));
  const loadingAttr = ebook ? '' : ' loading="lazy"';

  const showDescLabel = formatLabel(
    ctx.t,
    'show_description',
    `Show description of Figure ${figureId}`,
    figureId
  );
  const hideDescLabel = formatLabel(
    ctx.t,
    'hide_description',
    `Hide description of Figure ${figureId}`,
    figureId
  );

  let inner = '';

  if (image !== '') {
    const parts: string[] = [];
    if (video !== '') {
      parts.push(
        `    <iframe class="fig-mobile fig-desktop video-embed" src="${escapeAttr(video)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen width="${escapeAttr(String(videoWidth))}" height="${escapeAttr(String(videoHeight))}" aria-labelledby="${anchor}-caption" aria-describedby="${anchor}-description"${loadingAttr}></iframe>`
      );
    }
    if (!ebook && gif !== '') {
      parts.push(
        `    <picture class="fig-mobile fig-desktop video-embed">\n` +
          `      <source media="(prefers-reduced-motion: no-preference)" type="image/gif" srcset="${escapeAttr(gif)}" width="${escapeAttr(String(gifWidth))}" height="${escapeAttr(String(gifHeight))}">\n` +
          `      <img src="${escapeAttr(image)}" alt="${altText}" aria-labelledby="${anchor}-caption" aria-describedby="${anchor}-description" width="${escapeAttr(String(width))}" height="${escapeAttr(String(height))}"${loadingAttr}>\n` +
          `    </picture>`
      );
    }

    const anchorClass = !ebook && (video || gif) ? 'video-fallback-image' : '';
    const anchorClassAttr = anchorClass ? ` class="${anchorClass}"` : '';

    let anchorInner = '';
    if (chartUrl !== '') {
      anchorInner = `<img src="${escapeAttr(image)}" alt="${altText}" aria-labelledby="${anchor}-caption" aria-describedby="${anchor}-description" width="${escapeAttr(String(width))}" height="${escapeAttr(String(height))}" data-width="${escapeAttr(String(dataWidth))}" data-height="${escapeAttr(String(dataHeight))}" data-seamless="" data-frameborder="0" data-scrolling="no" data-iframe="${escapeAttr(chartUrl)}"${loadingAttr}>`;
    } else if (!ebook && iframe !== '') {
      anchorInner = `<iframe class="fig-mobile fig-desktop fig-iframe" seamless frameborder="0" src="${escapeAttr(image)}" width="${escapeAttr(String(width))}" height="${escapeAttr(String(height))}" aria-labelledby="${anchor}-caption" aria-describedby="${anchor}-description"${loadingAttr}></iframe>`;
    } else {
      const classAttr = classes ? ` class="${escapeAttr(classes)}"` : '';
      anchorInner = `<img src="${escapeAttr(image)}"${classAttr} alt="${altText}" aria-labelledby="${anchor}-caption" aria-describedby="${anchor}-description" width="${escapeAttr(String(width))}" height="${escapeAttr(String(height))}"${loadingAttr}>`;
    }

    parts.push(`    <a href="${escapeAttr(link)}"${anchorClassAttr}>\n      ${anchorInner}\n    </a>`);

    if (!ebook) {
      const dropdown = renderFigureDropdown(ctx, { sheets_gid: sheetsGid, sql_file: sqlFile, image }, anchor);
      if (dropdown) parts.push(`    ${dropdown}`);
    }

    inner =
      `  <div class="figure-wrapper">\n` +
      `${parts.join('\n')}\n` +
      `  </div>\n` +
      `  <details class="fig-description-details">\n` +
      `    <summary class="fig-description-button"><span class="fig-description-show">${showDescLabel}</span><span class="fig-description-hide">${hideDescLabel}</span></summary>\n` +
      `    <div id="${anchor}-description" class="fig-description">${description}</div>\n` +
      `  </details>\n`;
  } else if (content !== '') {
    const classAttr = classes ? ` class="${escapeAttr(classes)}"` : '';
    const dropdown = !ebook
      ? renderFigureDropdown(ctx, { sheets_gid: sheetsGid, sql_file: sqlFile, image }, anchor)
      : '';
    inner =
      `  <div class="figure-wrapper">\n` +
      `    <div${classAttr}>${content}</div>\n` +
      (dropdown ? `    ${dropdown}\n` : '') +
      `  </div>\n`;
  }

  const figcaptionHtml = renderFigureLink(
    {
      id,
      caption: rawCaption,
      sheets_gid: sheetsGid,
      sql_file: sqlFile,
      image,
      ebook,
    },
    ctx
  );

  return `<figure id="${anchor}">\n${inner}  <figcaption id="${anchor}-caption">${figcaptionHtml}</figcaption>\n</figure>`;
}

export function renderSwatch(color: string): string {
  const safe = escapeAttr(color);
  return (
    `<svg width="10" height="15" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">` +
    `<title>${safe}</title>` +
    `<rect x="0" y="0" width="10" height="15" stroke="black" fill="${safe}" stroke-width="1" />` +
    `</svg>`
  );
}

/**
 * Convert a parsed `figure_markup` macro call into typed `FigureMarkupProps`.
 */
export function toFigureMarkupProps(call: ParsedMacroCall, id: number): FigureMarkupProps {
  const k = call.kwargs;
  const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v));
  const numOrStr = (v: unknown) =>
    typeof v === 'number' || typeof v === 'string' ? v : undefined;

  return {
    id,
    image: str(k.image),
    link: str(k.link),
    video: str(k.video),
    gif: str(k.gif),
    iframe: str(k.iframe),
    caption: str(k.caption),
    alt: str(k.alt),
    description: str(k.description),
    chart_url: str(k.chart_url),
    sheets_gid: str(k.sheets_gid),
    sql_file: str(k.sql_file),
    width: numOrStr(k.width),
    height: numOrStr(k.height),
    video_width: numOrStr(k.video_width),
    video_height: numOrStr(k.video_height),
    gif_width: numOrStr(k.gif_width),
    gif_height: numOrStr(k.gif_height),
    data_width: numOrStr(k.data_width),
    data_height: numOrStr(k.data_height),
    content: str(k.content),
    classes: str(k.classes),
    ebook: typeof k.ebook === 'boolean' ? k.ebook : undefined,
  };
}

/**
 * Convert a parsed `figure_link` macro call into typed `FigureLinkProps`.
 */
export function toFigureLinkProps(call: ParsedMacroCall, id: number): FigureLinkProps {
  const k = call.kwargs;
  const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v));

  return {
    id,
    caption: str(k.caption ?? call.args[0]),
    sheets_gid: str(k.sheets_gid),
    sql_file: str(k.sql_file),
    image: str(k.image),
    ebook: typeof k.ebook === 'boolean' ? k.ebook : undefined,
  };
}
