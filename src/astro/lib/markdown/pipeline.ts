import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import { parse as parseYaml } from 'yaml';
import { smartypantsu as smartypantsFn } from 'smartypants';
import { createHighlighter, type Highlighter, type ShikiTransformer } from 'shiki';

import type {
  ChapterMetadata,
  RenderedMarkdownResult,
  RenderMode,
  TocHeading,
} from '../types.ts';
import { chapterFrontmatterSchema } from '../schemas.ts';
import {
  findMacros,
  renderFigureDropdown,
  renderFigureLink,
  renderFigureMarkup,
  renderSwatch,
  toFigureLinkProps,
  toFigureMarkupProps,
  type MacroRenderContext,
  type ParsedMacroCall,
} from './macros.ts';
import { convertSimpleMarkdown, transformHtmlForEbook } from './ebook-transform.ts';

export interface RenderChapterContext {
  year: string;
  chapter: string;
  lang?: string;
  mode?: RenderMode;
  chapterNumber?: number | string;
  resultsUrl?: string;
  /** Localized string lookup (e.g. `figure_sql`, `figure_data`, `figure_image`, `explore_the_results`, `figure_text`, `show_description`, `hide_description`). */
  t?: (key: string) => string;
}

const DEFAULT_LABELS: Record<string, string> = {
  explore_the_results: 'Explore the results',
  figure_sql: 'View query',
  figure_data: 'View data',
  figure_image: 'View image',
  figure_text: 'Figure {figure_id}.',
  show_description: 'Show description of Figure {figure_id}',
  hide_description: 'Hide description of Figure {figure_id}',
};

function defaultT(key: string): string {
  return DEFAULT_LABELS[key] ?? '';
}

const SHIKI_LANGS = [
  'html',
  'css',
  'javascript',
  'json',
  'sql',
  'http',
  'bash',
  'xml',
  'yaml',
] as const;

const LANG_ALIASES: Record<string, string> = {
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  htm: 'html',
  svg: 'xml',
  yml: 'yaml',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  plaintext: 'text',
  txt: 'text',
  none: 'text',
};

/**
 * Converts Shiki inline `style` declarations into CSS classes defined in
 * `/static/css/shiki.css` so highlighted code blocks have zero inline styles.
 */
function styleToShikiClasses(style: string): string[] {
  const classes: string[] = [];
  for (const decl of style.split(';')) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx === -1) continue;
    const prop = decl.slice(0, colonIdx).trim().toLowerCase();
    const val = decl.slice(colonIdx + 1).trim().toLowerCase();
    if (!val) continue;

    if (prop === 'color' && val.startsWith('#')) {
      classes.push(`shiki-c-${val.slice(1)}`);
    } else if (prop === 'background-color' && val.startsWith('#')) {
      classes.push(`shiki-bg-${val.slice(1)}`);
    } else if (prop === 'font-style' && val === 'italic') {
      classes.push('shiki-italic');
    } else if (prop === 'font-weight' && (val === 'bold' || val === '700')) {
      classes.push('shiki-bold');
    } else if (prop === 'text-decoration' && val.includes('underline')) {
      classes.push('shiki-underline');
    }
  }
  return classes;
}

const shikiClassTransformer: ShikiTransformer = {
  name: 'almanac-inline-style-to-class',
  pre(node) {
    if (typeof node.properties.style === 'string') {
      const classes = styleToShikiClasses(node.properties.style);
      for (const cls of classes) {
        this.addClassToHast(node, cls);
      }
      delete node.properties.style;
    }
  },
  span(node) {
    if (typeof node.properties.style === 'string') {
      const classes = styleToShikiClasses(node.properties.style);
      for (const cls of classes) {
        this.addClassToHast(node, cls);
      }
      delete node.properties.style;
    }
  },
};

let shikiPromise: Promise<Highlighter> | null = null;

async function getShikiHighlighter(): Promise<Highlighter> {
  if (!shikiPromise) {
    shikiPromise = createHighlighter({
      themes: ['github-light'],
      langs: [...SHIKI_LANGS],
    });
  }
  return shikiPromise;
}

/**
 * Fallback line-based frontmatter parser for files that contain unquoted colons
 * or Showdown-specific metadata conventions that strict YAML rejects.
 */
function parseLegacyFrontmatter(raw: string): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  const lines = raw.split(/\r?\n/);
  let currentKey: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const kvMatch = /^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (kvMatch) {
      currentKey = kvMatch[1];
      let val = kvMatch[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      result[currentKey] = val;
    } else if (currentKey && (line.startsWith('  ') || line.startsWith('\t'))) {
      result[currentKey] = `${String(result[currentKey] ?? '')} ${trimmed}`.trim();
    }
  }
  return result;
}

/**
 * Split and parse YAML frontmatter (`--- ... ---`) from a chapter Markdown file.
 */
export function parseFrontmatter(markdown: string): {
  rawMetadata: Record<string, unknown>;
  body: string;
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(markdown);
  if (!match) {
    return { rawMetadata: {}, body: markdown };
  }

  const rawFm = match[1];
  const body = markdown.slice(match[0].length);

  let parsed: Record<string, unknown>;
  try {
    const yamlObj = parseYaml(rawFm);
    parsed =
      yamlObj && typeof yamlObj === 'object' && !Array.isArray(yamlObj)
        ? (yamlObj as Record<string, unknown>)
        : {};
  } catch {
    parsed = parseLegacyFrontmatter(rawFm);
  }

  return { rawMetadata: parsed, body };
}

function slugifyHeading(text: string): string {
  let stripped = text;
  let prev: string;
  do {
    prev = stripped;
    stripped = stripped.replace(/<[^>]*>/g, '');
  } while (stripped !== prev);
  return stripped
    .replace(/[<>]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function extractText(node: any): string {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  if (Array.isArray(node.children)) {
    return node.children.map(extractText).join('');
  }
  return '';
}

/**
 * Render an AST node's children back to simple HTML (for TOC titles).
 */
function serializeChildrenToHtml(node: any): string {
  if (!node) return '';
  if (node.type === 'text') {
    return String(node.value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
  if (node.type === 'raw') return node.value ?? '';
  if (node.type === 'element') {
    const inner = (node.children ?? []).map(serializeChildrenToHtml).join('');
    if (node.tagName === 'code') return `<code>${inner}</code>`;
    if (node.tagName === 'em') return `<em>${inner}</em>`;
    if (node.tagName === 'strong') return `<strong>${inner}</strong>`;
    if (node.tagName === 'a') return inner;
    return `<${node.tagName}>${inner}</${node.tagName}>`;
  }
  if (Array.isArray(node.children)) {
    return node.children.map(serializeChildrenToHtml).join('');
  }
  return '';
}

function nestHeadings(
  flat: Array<{ id: string; level: number; title: string }>
): TocHeading[] {
  if (flat.length === 0) return [];
  const source = [...flat];
  const startingLevel = source[0].level;

  const nest = (currentLevel: number): TocHeading[] => {
    const target: TocHeading[] = [];
    while (source.length > 0) {
      const item = source.shift()!;
      const heading: TocHeading = {
        id: item.id,
        level: item.level,
        title: item.title,
      };
      if (item.level === currentLevel) {
        target.push(heading);
      } else if (item.level > currentLevel) {
        source.unshift(item);
        const parent = target[target.length - 1];
        const children = nest(item.level);
        if (parent) {
          parent.children = [...(parent.children ?? []), ...children];
        } else {
          target.push(...children);
        }
      } else {
        source.unshift(item);
        return target;
      }
    }
    return target;
  };

  return nest(startingLevel);
}

/**
 * Check whether an HTML tag is one inside which smartypants must never run.
 */
const SMARTYPANTS_SKIP_TAGS = new Set(['code', 'pre', 'script', 'style', 'svg', 'title']);

/**
 * Apply smartypants typographic punctuation (`qBe` style — avoids `--` to em-dash)
 * to metadata string values.
 */
function typographMetadata(raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (typeof val === 'string') {
      const decoded = val.replace(/&quot;/g, '"');
      const typographed = smartypantsFn(decoded);
      out[key] = typographed.replace(/"/g, '&quot;');
    } else {
      out[key] = val;
    }
  }
  return out;
}

/**
 * Replace supported Jinja macros (`figure_markup`, `figure_link`, `swatch`) with
 * inert HTML placeholders so `remark-parse` cannot mangle multi-line kwargs.
 */
function extractMacrosToPlaceholders(markdown: string): {
  processed: string;
  macros: Map<string, ParsedMacroCall>;
} {
  const macros = new Map<string, ParsedMacroCall>();
  const calls = findMacros(markdown);
  if (calls.length === 0) {
    return { processed: markdown, macros };
  }

  let out = '';
  let lastEnd = 0;
  let idx = 0;

  for (const call of calls) {
    out += markdown.slice(lastEnd, call.start);
    const id = `M${idx++}`;
    macros.set(id, call);

    if (call.name === 'figure_markup') {
      // Block-level placeholder with surrounding blank lines so remark keeps it out of <p>
      out += `\n\n<figure data-macro-id="${id}"></figure>\n\n`;
    } else {
      out += `<span data-macro-id="${id}"></span>`;
    }
    lastEnd = call.end;
  }

  out += markdown.slice(lastEnd);
  return { processed: out, macros };
}

const OPTIONAL_STRING_FIELDS = [
  'discuss',
  'results',
  'doi',
  'hero_alt',
  'featured_quote',
  'featured_stat_1',
  'featured_stat_2',
  'featured_stat_3',
  'featured_stat_label_1',
  'featured_stat_label_2',
  'featured_stat_label_3',
] as const;

/**
 * Build the `ChapterMetadata` object validated by Zod, including `<author>_bio`
 * Markdown conversion.
 */
function buildChapterMetadata(
  rawMetadata: Record<string, unknown>,
  ctx: RenderChapterContext
): ChapterMetadata {
  const typographed = typographMetadata(rawMetadata);

  // Coerce numeric YAML scalars (e.g. `discuss: 2040`, `featured_stat_1: 42`) to strings
  // and drop explicit nulls so Zod optional-string fields do not fail validation.
  const normalized: Record<string, unknown> = { ...typographed };
  for (const field of OPTIONAL_STRING_FIELDS) {
    const val = normalized[field];
    if (val === null || val === undefined) {
      delete normalized[field];
    } else if (typeof val !== 'string') {
      normalized[field] = String(val);
    }
  }
  if (normalized.title !== undefined && normalized.title !== null && typeof normalized.title !== 'string') {
    normalized.title = String(normalized.title);
  }
  if (
    normalized.description !== undefined &&
    normalized.description !== null &&
    typeof normalized.description !== 'string'
  ) {
    normalized.description = String(normalized.description);
  }

  const parsed = chapterFrontmatterSchema.safeParse({
    ...normalized,
    chapter: normalized.chapter || ctx.chapter,
    chapter_number:
      ctx.chapterNumber !== undefined
        ? Number(ctx.chapterNumber)
        : normalized.chapter_number ?? 0,
  });

  const metadata: ChapterMetadata = parsed.success
    ? (parsed.data as ChapterMetadata)
    : ({
        ...normalized,
        title: String(normalized.title ?? ''),
        description: String(normalized.description ?? ''),
        chapter: String(normalized.chapter || ctx.chapter),
        chapter_number: Number(ctx.chapterNumber ?? normalized.chapter_number ?? 0),
        authors: [],
        reviewers: [],
        analysts: [],
        editors: [],
        translators: [],
      } as ChapterMetadata);

  // Convert `<author>_bio` fields using simple Markdown (matching legacy generate_chapters.js)
  for (const author of metadata.authors) {
    const bioKey = `${author}_bio`;
    const bioVal = metadata[bioKey];
    if (typeof bioVal === 'string' && bioVal.trim()) {
      metadata[bioKey] = convertSimpleMarkdown(bioVal.replace(/&quot;/g, '"'));
    }
  }

  return metadata;
}

/**
 * Check if a text node contains inline Markdown syntax worth converting inside
 * raw HTML blocks (`<th>`, `<td>`, `<p class="note">`, `<aside class="note">`, `<blockquote>`).
 */
function looksLikeInlineMarkdown(text: string): boolean {
  return /[*_`\[]|&lt;|<http/.test(text);
}

/**
 * Single-pass unified/remark/rehype pipeline that converts a Web Almanac chapter
 * Markdown file directly into rendered HTML, nested TOC, validated metadata, and
 * final figure count.
 */
export async function renderChapterMarkdown(
  markdown: string,
  ctx: RenderChapterContext
): Promise<RenderedMarkdownResult> {
  const mode: RenderMode = ctx.mode ?? 'web';
  const ebook = mode === 'ebook';
  const lang = ctx.lang ?? 'en';
  const t = ctx.t ?? defaultT;

  const { rawMetadata, body } = parseFrontmatter(markdown);
  const metadata = buildChapterMetadata(rawMetadata, ctx);
  const chapterNumber = metadata.chapter_number;
  const resultsUrl = ctx.resultsUrl ?? (typeof metadata.results === 'string' ? metadata.results : '');

  const macroCtx: MacroRenderContext = {
    year: ctx.year,
    chapter: ctx.chapter,
    chapterNumber,
    resultsUrl,
    ebook,
    t,
    convertInlineMarkdown: convertSimpleMarkdown,
  };

  // Pre-extract Jinja macros before remark parses Markdown
  const { processed: bodyWithPlaceholders, macros } = extractMacrosToPlaceholders(body);

  let figureCount = 0;
  const flatHeadings: Array<{ id: string; level: number; title: string }> = [];
  const tableDropdownMap = new WeakMap<object, { sheets_gid?: string; sql_file?: string; image?: string }>();
  const codeBlocksToHighlight: Array<{ node: any; lang: string; code: string }> = [];

  const rehypeAlmanacPlugin = () => (tree: any) => {
    const seenHeadingIds = new Map<string, number>();

    // Pass 1: Heading IDs (including Showdown `{#custom-id}` syntax), anchor links, and TOC extraction
    visit(tree, 'element', (node: any) => {
      if (!/^h[1-6]$/.test(node.tagName)) return;

      const level = Number(node.tagName[1]);
      let id = typeof node.properties?.id === 'string' ? node.properties.id : '';

      // Support Showdown-style `{#custom-id}` suffix inside heading text
      const lastChild = node.children?.[node.children.length - 1];
      if (lastChild && lastChild.type === 'text' && typeof lastChild.value === 'string') {
        const customIdMatch = /\s*\{#([a-zA-Z0-9_-]+)\}\s*$/.exec(lastChild.value);
        if (customIdMatch) {
          id = customIdMatch[1];
          lastChild.value = lastChild.value.slice(0, customIdMatch.index);
        }
      }

      const rawText = extractText(node).trim();
      if (!id) {
        id = slugifyHeading(rawText);
      }

      if (id) {
        if (seenHeadingIds.has(id)) {
          let count = seenHeadingIds.get(id)! + 1;
          let candidate = `${id}-${count}`;
          while (seenHeadingIds.has(candidate)) {
            count += 1;
            candidate = `${id}-${count}`;
          }
          seenHeadingIds.set(id, count);
          seenHeadingIds.set(candidate, 0);
          id = candidate;
        } else {
          seenHeadingIds.set(id, 0);
        }
      }

      node.properties = node.properties ?? {};
      if (id) {
        node.properties.id = id;
      }

      // Wrap h2-h6 contents in anchor link (matching generate_header_links.js)
      if (level >= 2 && id) {
        const hasAnchor =
          node.children?.length === 1 &&
          node.children[0].type === 'element' &&
          node.children[0].tagName === 'a' &&
          String(node.children[0].properties?.className ?? '').includes('anchor-link');

        if (!hasAnchor) {
          const originalChildren = node.children ?? [];
          node.children = [
            {
              type: 'element',
              tagName: 'a',
              properties: { href: `#${id}`, className: ['anchor-link'] },
              children: originalChildren,
            },
          ];
        }
      }

      const title = serializeChildrenToHtml(node).trim();
      flatHeadings.push({ id, level, title });
    });

    // Pass 2: Sequential figure numbering + macro expansion + table dropdown tracking
    visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
      if (!parent || index === undefined) return;

      const macroId = node.properties?.dataMacroId;
      if (typeof macroId === 'string' && macros.has(macroId)) {
        const call = macros.get(macroId)!;

        if (call.name === 'figure_markup') {
          figureCount += 1;
          const props = toFigureMarkupProps(call, figureCount);
          const html = renderFigureMarkup(props, macroCtx);
          parent.children[index] = { type: 'raw', value: html };
          return 'skip';
        }

        if (call.name === 'figure_link') {
          const props = toFigureLinkProps(call, figureCount);
          const html = renderFigureLink(props, macroCtx);
          // Track dropdown metadata for enclosing <figure> if present
          if (parent.tagName === 'figcaption') {
            tableDropdownMap.set(parent, {
              sheets_gid: props.sheets_gid,
              sql_file: props.sql_file,
              image: props.image,
            });
          }
          parent.children[index] = { type: 'raw', value: html };
          return 'skip';
        }

        if (call.name === 'swatch') {
          const color = String(call.kwargs.color ?? call.args[0] ?? '');
          parent.children[index] = { type: 'raw', value: renderSwatch(color) };
          return 'skip';
        }
      }

      // Number non-macro <figure><table> blocks sequentially
      if (node.tagName === 'figure') {
        const hasTable = (node.children ?? []).some(
          (child: any) => child.type === 'element' && child.tagName === 'table'
        );
        if (hasTable && !node.properties?.id) {
          figureCount += 1;
          node.properties = node.properties ?? {};
          node.properties.id = ebook ? `fig-${chapterNumber}-${figureCount}` : `fig-${figureCount}`;
        }
      }
    });

    // Pass 3: Inner-HTML Markdown conversion for th, td, p.note, aside.note, blockquote
    visit(tree, 'element', (node: any) => {
      const classes = Array.isArray(node.properties?.className)
        ? node.properties.className
        : typeof node.properties?.className === 'string'
          ? node.properties.className.split(/\s+/)
          : [];

      const isNote =
        (node.tagName === 'p' || node.tagName === 'aside') && classes.includes('note');
      const isTarget =
        node.tagName === 'th' ||
        node.tagName === 'td' ||
        node.tagName === 'blockquote' ||
        isNote;

      if (!isTarget || !Array.isArray(node.children)) return;

      // Collapse backtick-wrapped HTML tags split by rehypeRaw (e.g. "Data URI `", <img>, "`s")
      for (let i = 0; i < node.children.length - 2; i++) {
        const prev = node.children[i];
        const mid = node.children[i + 1];
        const next = node.children[i + 2];
        if (
          prev?.type === 'text' &&
          typeof prev.value === 'string' &&
          prev.value.endsWith('`') &&
          mid?.type === 'element' &&
          typeof mid.tagName === 'string' &&
          next?.type === 'text' &&
          typeof next.value === 'string' &&
          next.value.startsWith('`')
        ) {
          prev.value = prev.value.slice(0, -1);
          node.children[i + 1] = {
            type: 'element',
            tagName: 'code',
            properties: {},
            children: [{ type: 'text', value: `<${mid.tagName}>` }],
          };
          next.value = next.value.slice(1);
        }
      }

      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'text' && typeof child.value === 'string' && looksLikeInlineMarkdown(child.value)) {
          const converted = convertSimpleMarkdown(child.value);
          if (converted !== child.value) {
            node.children[i] = { type: 'raw', value: converted };
          }
        }
      }
    });

    // Pass 4: Responsive table wrapping + figure_dropdown injection (web mode)
    if (!ebook) {
      visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
        if (node.tagName !== 'table' || !parent || index === undefined) return;

        // Avoid double-wrapping
        const parentClasses = Array.isArray(parent.properties?.className)
          ? parent.properties.className
          : [];
        if (parentClasses.includes('table-wrap-container')) return;

        const isInsideFigure = parent.tagName === 'figure';
        const figId =
          isInsideFigure && typeof parent.properties?.id === 'string' && parent.properties.id
            ? parent.properties.id
            : undefined;
        const figcaption = isInsideFigure
          ? (parent.children ?? []).find(
              (child: any) => child.type === 'element' && child.tagName === 'figcaption'
            )
          : undefined;

        let captionId: string | undefined;
        if (figId && figcaption) {
          figcaption.properties = figcaption.properties ?? {};
          captionId =
            typeof figcaption.properties.id === 'string' && figcaption.properties.id
              ? figcaption.properties.id
              : `${figId}-caption`;
          figcaption.properties.id = captionId;
        }

        const containerProps: Record<string, unknown> = {
          className: ['table-wrap-container'],
          tabindex: '0',
          role: 'region',
        };
        if (captionId) {
          containerProps['aria-labelledby'] = captionId;
        }

        const wrapChildren: any[] = [
          {
            type: 'element',
            tagName: 'div',
            properties: containerProps,
            children: [node],
          },
        ];

        // If inside a <figure>, find figcaption dropdown metadata
        if (figcaption) {
          const dropdownMeta = tableDropdownMap.get(figcaption);
          if (dropdownMeta) {
            const dropdownHtml = renderFigureDropdown(macroCtx, dropdownMeta, figId);
            if (dropdownHtml) {
              wrapChildren.push({ type: 'raw', value: dropdownHtml });
            }
          }
        }

        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: wrapChildren,
        };
        return 'skip';
      });
    }

    // Pass 5: Lazy loading on figure img/iframe (web mode only)
    if (!ebook) {
      visit(tree, 'element', (node: any) => {
        if (node.tagName !== 'figure') return;
        visit(node, 'element', (child: any) => {
          if (child.tagName === 'img' || child.tagName === 'iframe') {
            child.properties = child.properties ?? {};
            if (!child.properties.loading) {
              child.properties.loading = 'lazy';
            }
          }
        });
      });
    }

    // Pass 6: Collect <pre><code> blocks for Shiki highlighting
    visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
      if (node.tagName !== 'pre' || !parent || index === undefined) return;
      const codeEl = (node.children ?? []).find(
        (c: any) => c.type === 'element' && c.tagName === 'code'
      );
      if (!codeEl) return;

      const classes = Array.isArray(codeEl.properties?.className)
        ? codeEl.properties.className
        : typeof codeEl.properties?.className === 'string'
          ? codeEl.properties.className.split(/\s+/)
          : [];
      const langClass = classes.find((c: string) => c.startsWith('language-'));
      if (!langClass) return;

      const rawLang = langClass.replace(/^language-/, '').toLowerCase();
      const lang = LANG_ALIASES[rawLang] ?? rawLang;
      const code = extractText(codeEl).replace(/\n$/, '');

      codeBlocksToHighlight.push({ node, lang, code });
    });

    // Pass 7: Smartypants (`qBe` style) on HTML text nodes ONLY (never inside code/pre/script/style/svg)
    const walkSmartypants = (node: any, skip: boolean) => {
      if (!node) return;
      const isSkipTag =
        node.type === 'element' && SMARTYPANTS_SKIP_TAGS.has(String(node.tagName).toLowerCase());
      const nextSkip = skip || isSkipTag;

      if (node.type === 'text' && !nextSkip && typeof node.value === 'string') {
        node.value = smartypantsFn(node.value, 'qBe');
        return;
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          walkSmartypants(child, nextSkip);
        }
      }
    };
    walkSmartypants(tree, false);
  };

  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeAlmanacPlugin)
    .use(rehypeStringify, { allowDangerousHtml: true });

  const tree = processor.parse(bodyWithPlaceholders);
  const transformedTree = await processor.run(tree);

  // Apply Shiki syntax highlighting asynchronously to collected <pre><code> blocks
  if (codeBlocksToHighlight.length > 0) {
    const highlighter = await getShikiHighlighter();
    const loadedLangs = new Set(highlighter.getLoadedLanguages());

    for (const block of codeBlocksToHighlight) {
      const effectiveLang = loadedLangs.has(block.lang) ? block.lang : 'text';
      const highlighted = highlighter.codeToHtml(block.code, {
        lang: effectiveLang,
        theme: 'github-light',
        transformers: [shikiClassTransformer],
      });
      // Mutate the pre node in place into a raw HTML node with Shiki markup
      block.node.type = 'raw';
      block.node.value = highlighted;
      delete block.node.tagName;
      delete block.node.properties;
      delete block.node.children;
    }
  }

  let html = processor.stringify(transformedTree as any);

  if (ebook) {
    html = transformHtmlForEbook(html, {
      chapter: ctx.chapter,
      chapterNumber,
      lang,
    });
  }

  const toc = nestHeadings(flatHeadings);

  return {
    html,
    toc,
    metadata,
    figureCount,
  };
}
