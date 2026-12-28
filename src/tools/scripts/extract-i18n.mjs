#!/usr/bin/env node
/**
 * Reusable, idempotent i18n & content-page extraction codemod.
 *
 * Usage:
 *   node src/tools/scripts/extract-i18n.mjs              # Extract all languages
 *   node src/tools/scripts/extract-i18n.mjs --lang ru    # Extract a single language
 *   node src/tools/scripts/extract-i18n.mjs --lang ar    # Example for migrating an open PR
 *
 * Outputs:
 *   - src/astro/i18n/<lang>.json
 *   - src/astro/content-pages/<lang>/<year>/methodology.md
 *   - src/astro/content-pages/<lang>/accessibility-statement.md
 *
 * Key naming convention for colliding block names across templates:
 *   - base.html: unprefixed (title, description, skip_navigation, etc.)
 *   - base_chapter.html: chapter_title, chapter_description, chapter_twitter_image_alt; others unprefixed
 *   - base_ebook.html: ebook_page_title, ebook_intro_title, ebook_intro_sub_title,
 *                      ebook_about_title, ebook_description, ebook_spine_title, ebook_twitter_image_alt
 *   - error.html: unknown_error, expandedTitle, expandedErrorMessage,
 *                 error_status_<code>, error_message_<normalized_key>
 *   - search.html: search_page_title, search_description, search_twitter_image_alt,
 *                  no_results, search_in_english
 *   - <year>/index.html: index_title_page, index_description, index_twitter_image_alt
 *   - <year>/contributors.html: contributors_title_page, contributors_description,
 *                               filter_by_team, filter_by, join_the_team_title, join_the_team_text
 *   - <year>/table_of_contents.html: toc_title_page, toc_description, toc_twitter_image_alt
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stringify as stringifyYaml } from 'yaml';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(SCRIPT_DIR, '../..');
const TEMPLATES_DIR = path.join(SRC_DIR, 'templates');
const I18N_OUT_DIR = path.join(SRC_DIR, 'astro', 'i18n');
const CONTENT_PAGES_OUT_DIR = path.join(SRC_DIR, 'astro', 'content-pages');

const METHODOLOGY_META_BLOCKS = [
  'title',
  'description',
  'twitter_image_alt',
  'accessibilityResultsSheet',
  'numWebsites',
  'numMobileWebsites',
  'numDesktopWebsites',
  'edition',
  'callForContributorsLink',
  'kickOffMonth',
  'preparingMonths',
  'cruxReleaseDate',
  'cruxDataMonth',
  'desktopUserAgent',
  'mobileUserAgent',
  'desktopConnectionSpeed',
  'desktopViewport',
  'desktopDpr',
  'desktopCPUSlowdown',
  'mobileConnectionSpeed',
  'mobileViewport',
  'mobileDpr',
  'mobileCPUSlowdown',
  'lighthouseVersion',
  'lighthouseDesktopCPUSlowDown',
  'lighthouseDesktopDownloadThroughout',
  'lighthouseDesktopUploadThroughout',
  'lighthouseDesktopRTT',
  'lighthouseMobileCPUSlowDown',
  'lighthouseMobileDownloadThroughout',
  'lighthouseMobileUploadThroughout',
  'lighthouseMobileRTT',
  'wappalyzerCategories',
  'wappalyzerTechnologies',
];

const YEAR_BASE_BLOCKS = [
  'methodology_stat_1',
  'methodology_stat_2',
  'total_websites',
  'dataset',
  'almanacMonthDigit',
  'foreword',
  'call_for_contributors_link',
];

function parseArgs(argv) {
  let targetLang = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--lang' && i + 1 < argv.length) {
      targetLang = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--lang=')) {
      targetLang = arg.slice('--lang='.length);
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node src/tools/scripts/extract-i18n.mjs [--lang <code>]');
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return { targetLang };
}

function stripJinjaComments(source) {
  return source.replace(/\{#[\s\S]*?#\}/g, '');
}

/**
 * Extract top-level {% block name %}...{% endblock %} definitions.
 */
function extractBlocks(source) {
  const cleaned = stripJinjaComments(source);
  const blocks = {};
  const openRe = /\{%-?\s*block\s+(\w+)\s*-?%\}/g;
  let match;
  while ((match = openRe.exec(cleaned)) !== null) {
    const name = match[1];
    const startIdx = match.index + match[0].length;
    const endRe = /\{%-?\s*endblock(?:\s+\w+)?\s*-?%\}/g;
    endRe.lastIndex = startIdx;
    const endMatch = endRe.exec(cleaned);
    if (!endMatch) continue;
    blocks[name] = cleaned.slice(startIdx, endMatch.index).trim();
    openRe.lastIndex = endMatch.index + endMatch[0].length;
  }
  return blocks;
}

/**
 * Extract {% macro name(args) %}...{% endmacro %} definitions.
 */
function extractMacros(source) {
  const cleaned = stripJinjaComments(source);
  const macros = {};
  const openRe = /\{%-?\s*macro\s+(\w+)\s*\([^)]*\)\s*-?%\}/g;
  let match;
  while ((match = openRe.exec(cleaned)) !== null) {
    const name = match[1];
    const startIdx = match.index + match[0].length;
    const endRe = /\{%-?\s*endmacro\s*-?%\}/g;
    endRe.lastIndex = startIdx;
    const endMatch = endRe.exec(cleaned);
    if (!endMatch) continue;
    macros[name] = cleaned.slice(startIdx, endMatch.index).trim();
    openRe.lastIndex = endMatch.index + endMatch[0].length;
  }
  return macros;
}

/**
 * Parse a simple Python/Jinja dict literal assigned with `{% set name = { ... } %}`.
 */
function extractJinjaDict(source, varName) {
  const cleaned = stripJinjaComments(source);
  const startRe = new RegExp(`\\{%-?\\s*set\\s+${varName}\\s*=\\s*\\{`);
  const match = startRe.exec(cleaned);
  if (!match) return {};

  const openBraceIdx = match.index + match[0].length - 1;
  let depth = 0;
  let inString = null;
  let escaped = false;
  let closeBraceIdx = -1;

  for (let i = openBraceIdx; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\' && inString) {
      escaped = true;
      continue;
    }
    if (inString) {
      if (ch === inString) inString = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = ch;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        closeBraceIdx = i;
        break;
      }
    }
  }

  if (closeBraceIdx === -1) return {};
  const body = cleaned.slice(openBraceIdx + 1, closeBraceIdx);
  const result = {};

  // Parse key: value pairs inside the dict literal.
  let i = 0;
  const skipWsAndCommas = () => {
    while (i < body.length && /[\s,]/.test(body[i])) i += 1;
  };
  const readQuoted = () => {
    const quote = body[i];
    i += 1;
    let out = '';
    while (i < body.length) {
      const ch = body[i];
      if (ch === '\\' && i + 1 < body.length) {
        const next = body[i + 1];
        if (next === 'n') out += '\n';
        else if (next === 't') out += '\t';
        else if (next === 'r') out += '\r';
        else out += next;
        i += 2;
        continue;
      }
      if (ch === quote) {
        i += 1;
        return out;
      }
      out += ch;
      i += 1;
    }
    return out;
  };

  while (i < body.length) {
    skipWsAndCommas();
    if (i >= body.length) break;

    let key;
    if (body[i] === '"' || body[i] === "'") {
      key = readQuoted();
    } else {
      const numOrIdent = body.slice(i).match(/^(\w+)/);
      if (!numOrIdent) {
        i += 1;
        continue;
      }
      key = numOrIdent[1];
      i += key.length;
    }

    skipWsAndCommas();
    if (body[i] !== ':') continue;
    i += 1;
    skipWsAndCommas();

    let val;
    if (body[i] === '"' || body[i] === "'") {
      val = readQuoted();
    } else {
      const bare = body.slice(i).match(/^([^,\n}]+)/);
      if (!bare) continue;
      val = bare[1].trim();
      i += bare[0].length;
    }

    result[key] = val;
  }

  return result;
}

/**
 * Resolve Jinja `url_for(...)` calls into static URL paths.
 */
function resolveUrlFor(expr, lang, year) {
  const endpointMatch = expr.match(/^\s*['"]([^'"]+)['"]/);
  if (!endpointMatch) return `/${lang}/${year}/`;
  const endpoint = endpointMatch[1];

  const getArg = (name) => {
    const strMatch = expr.match(new RegExp(`\\b${name}\\s*=\\s*['"]([^'"]+)['"]`));
    if (strMatch) return strMatch[1];
    const varMatch = expr.match(new RegExp(`\\b${name}\\s*=\\s*(\\w+)`));
    if (varMatch) {
      if (varMatch[1] === 'lang') return lang;
      if (varMatch[1] === 'year') return year;
      if (varMatch[1] === 'DEFAULT_YEAR') return '2025';
    }
    return null;
  };

  const targetLang = getArg('lang') || lang;
  const targetYear = getArg('year') || year;
  const anchor = getArg('_anchor');
  const chapter = getArg('chapter');
  const page = getArg('page');
  const suffix = anchor ? `#${anchor}` : '';

  switch (endpoint) {
    case 'home':
      return `/${targetLang}/${targetYear}/${suffix}`;
    case 'chapter':
      return `/${targetLang}/${targetYear}/${chapter || ''}${suffix}`;
    case 'contributors':
      return `/${targetLang}/${targetYear}/contributors${suffix}`;
    case 'methodology':
      return `/${targetLang}/${targetYear}/methodology${suffix}`;
    case 'table_of_contents':
      return `/${targetLang}/${targetYear}/table-of-contents${suffix}`;
    case 'ebook':
      return `/${targetLang}/${targetYear}/ebook${suffix}`;
    case 'search':
      return `/${targetLang}/search${suffix}`;
    case 'accessibility_statement':
      return `/${targetLang}/accessibility-statement${suffix}`;
    case 'static': {
      const filename = getArg('filename');
      return filename ? `/static/${filename}${suffix}` : `/static/${suffix}`;
    }
    case 'lang_only':
      return `/${targetLang}/${page || ''}${suffix}`;
    default:
      if (page) return `/${targetLang}/${targetYear}/${page}${suffix}`;
      return `/${targetLang}/${targetYear}/${endpoint.replace(/_/g, '-')}${suffix}`;
  }
}

/**
 * Resolve Jinja expressions and control tags in HTML/Markdown content.
 */
function resolveJinjaContent(content, ctx) {
  const { lang, year, blocks = {}, yearBlocks = {} } = ctx;
  let out = stripJinjaComments(content);

  // Resolve url_for(...) calls inside {{ ... }}
  out = out.replace(/\{\{-?\s*url_for\(([\s\S]*?)\)\s*-?\}\}/g, (_, args) =>
    resolveUrlFor(args, lang, year)
  );

  // Resolve self.<block>() calls (up to 3 passes for nested references)
  for (let pass = 0; pass < 3; pass += 1) {
    out = out.replace(/\{\{-?\s*self\.(\w+)\(\)(?:\s*\|\s*[^}]+)?\s*-?\}\}/g, (_, name) => {
      if (Object.prototype.hasOwnProperty.call(blocks, name)) return blocks[name];
      if (Object.prototype.hasOwnProperty.call(yearBlocks, name)) return yearBlocks[name];
      return '';
    });
  }

  // Resolve simple variables
  out = out.replace(/\{\{-?\s*year\s*-?\}\}/g, year);
  out = out.replace(/\{\{-?\s*lang\s*-?\}\}/g, lang);
  out = out.replace(/\{\{-?\s*DEFAULT_YEAR\s*-?\}\}/g, '2025');
  out = out.replace(/\{\{-?\s*previous_year\s*-?\}\}/g, String(Number(year) - 1));
  out = out.replace(/\{\{-?\s*supported_chapters\s*\|\s*length\s*-?\}\}/g, '{chapterCount}');
  out = out.replace(/\{\{-?\s*config\.contributors\.items\(\)\s*\|\s*length\s*-?\}\}/g, '{contributorCount}');
  out = out.replace(/\{\{-?\s*ebook_size_in_mb\s*-?\}\}/g, '{ebookSizeMb}');
  out = out.replace(/\{\{-?\s*now\(\)\.year\s*-?\}\}/g, year);

  // Strip simple Jinja control tags (e.g. {% if ... %} / {% endif %}) if any remain in content
  out = out.replace(/\{%-?[\s\S]*?-?%\}/g, '');

  // Convert any remaining {{ expr }} safely into empty or placeholder text
  out = out.replace(/\{\{-?\s*([\s\S]*?)\s*-?\}\}/g, (_, expr) => {
    const trimmed = expr.trim();
    if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(trimmed)) return `{${trimmed}}`;
    return '';
  });

  return out;
}

/**
 * Extract plural_ru(...) noun tuples from contributors.html.
 */
function extractPlurals(source) {
  const cleaned = stripJinjaComments(source);
  const plurals = {};
  const re = /plural_ru\([^,]+,\s*\[([^\]]+)\]\s*\)/g;
  const matches = [...cleaned.matchAll(re)];
  const uniqueLists = [];
  for (const m of matches) {
    const items = [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]);
    if (items.length === 3) {
      const key = items.join('|');
      if (!uniqueLists.some((u) => u.key === key)) {
        uniqueLists.push({ key, items });
      }
    }
  }
  if (uniqueLists.length >= 1) {
    const [one, few, many] = uniqueLists[0].items;
    plurals.contributors = { one, few, many };
  }
  if (uniqueLists.length >= 2) {
    const [one, few, many] = uniqueLists[1].items;
    plurals.contributors_of = { one, few, many };
  }
  return plurals;
}

/**
 * Normalize block expressions for UI dictionary strings (keep {var} placeholders).
 */
function normalizeUiString(raw, lang, year) {
  if (!raw) return '';
  let out = stripJinjaComments(raw);
  out = out.replace(/\{\{-?\s*url_for\(([\s\S]*?)\)\s*-?\}\}/g, (_, args) =>
    resolveUrlFor(args, lang, year)
  );
  // Keep readable placeholders for runtime interpolation
  out = out.replace(/\{\{-?\s*year\s*-?\}\}/g, '{year}');
  out = out.replace(/\{\{-?\s*previous_year\s*-?\}\}/g, '{previousYear}');
  out = out.replace(/\{\{-?\s*DEFAULT_YEAR\s*-?\}\}/g, '{defaultYear}');
  out = out.replace(/\{\{-?\s*lang\s*-?\}\}/g, '{lang}');
  out = out.replace(/\{\{-?\s*ebook_size_in_mb\s*-?\}\}/g, '{ebookSizeMb}');
  out = out.replace(/\{\{-?\s*supported_chapters\s*\|\s*length\s*-?\}\}/g, '{chapterCount}');
  out = out.replace(/\{\{-?\s*config\.contributors\.items\(\)\s*\|\s*length\s*-?\}\}/g, '{contributorCount}');
  out = out.replace(/\{\{-?\s*self\.contributors\(\)\s*-?\}\}/g, '{contributors}');
  out = out.replace(/\{\{-?\s*self\.total_websites\(\)\s*-?\}\}/g, '{totalWebsites}');
  out = out.replace(/\{\{-?\s*self\.dataset\(\)\s*-?\}\}/g, '{dataset}');
  out = out.replace(/\{\{-?\s*self\.call_for_contributors_link\(\)\s*-?\}\}/g, '{callForContributorsLink}');
  out = out.replace(/\{\{-?\s*figure_id\([^)]*\)\s*-?\}\}/g, '{figureId}');
  out = out.replace(/\{\{-?\s*now\(\)\.year\s*-?\}\}/g, '{currentYear}');
  out = out.replace(/\{\{-?\s*metadata\.get\(['"]title['"]\)\s*-?\}\}/g, '{title}');
  out = out.replace(/\{\{-?\s*chapter\s*-?\}\}/g, '{chapter}');
  out = out.replace(/\{\{-?\s*twitterHandle\s*-?\}\}/g, '{twitterHandle}');
  out = out.replace(/\{\{-?\s*mastodonHandle\s*-?\}\}/g, '{mastodonHandle}');
  out = out.replace(/\{\{-?\s*blueskyHandle\s*-?\}\}/g, '{blueskyHandle}');
  out = out.replace(/\{\{-?\s*gitHubHandle\s*-?\}\}/g, '{gitHubHandle}');
  out = out.replace(/\{\{-?\s*authorName\s*-?\}\}/g, '{authorName}');
  out = out.replace(/\{\{-?\s*errorTitle\s*-?\}\}/g, '{errorTitle}');
  out = out.replace(/\{\{-?\s*errorCode\s*-?\}\}/g, '{errorCode}');
  out = out.replace(/\{\{-?\s*errorDescription\s*-?\}\}/g, '{errorDescription}');
  out = out.replace(/\{\{-?\s*errorMessage\s*-?\}\}/g, '{errorMessage}');
  // Simplify plural_ru(...) expressions to a clean placeholder
  out = out.replace(/\{\{-?\s*plural_ru\([\s\S]*?\)\s*-?\}\}/g, '{contributorsNoun}');
  // Remove simple whitespace/newline noise in multi-line blocks while keeping intentional HTML
  out = out.trim();
  return out;
}

function readIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf8');
}

function normalizeErrorKey(rawKey) {
  return rawKey
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function writeMarkdownFile(outPath, frontmatter, body) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const yaml = stringifyYaml(frontmatter, { lineWidth: 0 }).trimEnd();
  const content = `---\n${yaml}\n---\n\n${body.trim()}\n`;
  fs.writeFileSync(outPath, content, 'utf8');
}

function extractLanguage(lang) {
  const langDir = path.join(TEMPLATES_DIR, lang);
  if (!fs.existsSync(langDir)) {
    throw new Error(`Template directory not found for language: ${lang} (${langDir})`);
  }

  const years = fs
    .readdirSync(langDir)
    .filter((entry) => /^\d{4}$/.test(entry) && fs.statSync(path.join(langDir, entry)).isDirectory())
    .sort();
  const latestYear = years[years.length - 1] || '2025';

  const strings = {};
  const plurals = {};
  let localizedPartTitles = {};
  let localizedChapterTitles = {};
  let localizedTeamNames = {};
  let localizedTeamRole = {};
  const yearsOverrides = {};

  // 1. base.html
  const baseHtml = readIfExists(path.join(langDir, 'base.html'));
  if (baseHtml) {
    const blocks = extractBlocks(baseHtml);
    for (const [k, v] of Object.entries(blocks)) {
      if (k === 'announcement_text') {
        const cleaned = stripJinjaComments(v);
        const prevMatch = cleaned.match(/\{%-?\s*if\s+year\s*<\s*DEFAULT_YEAR\s*-?%\}([\s\S]*?)\{%-?\s*elif/);
        const cfcMatch = cleaned.match(/\{%-?\s*elif[\s\S]*?-?%\}([\s\S]*?)\{%-?\s*endif/);
        if (prevMatch) {
          const prevStr = prevMatch[1]
            .replace(/\{%-?\s*if[\s\S]*?-?%\}\s*\{\{\s*slug\s*\}\}\s*\{%-?\s*endif\s*-?%\}/g, '{slug}')
            .replace(/\{%-?[\s\S]*?-?%\}/g, '')
            .trim();
          strings.announcement_previous_edition = normalizeUiString(prevStr, lang, latestYear);
        }
        if (cfcMatch) {
          strings.announcement_call_for_contributors = normalizeUiString(cfcMatch[1].trim(), lang, latestYear);
        }
        continue;
      }
      strings[k] = normalizeUiString(v, lang, latestYear);
    }
    const macros = extractMacros(baseHtml);
    for (const [k, v] of Object.entries(macros)) {
      strings[k] = normalizeUiString(v, lang, latestYear);
    }
    localizedPartTitles = extractJinjaDict(baseHtml, 'localizedPartTitles');
    localizedChapterTitles = extractJinjaDict(baseHtml, 'localizedChapterTitles');
    localizedTeamNames = extractJinjaDict(baseHtml, 'localizedTeamNames');
    localizedTeamRole = extractJinjaDict(baseHtml, 'localizedTeamRole');
  }

  // 2. base_chapter.html
  const baseChapterHtml = readIfExists(path.join(langDir, 'base_chapter.html'));
  if (baseChapterHtml) {
    const blocks = extractBlocks(baseChapterHtml);
    const rename = {
      title: 'chapter_title',
      description: 'chapter_description',
      twitter_image_alt: 'chapter_twitter_image_alt',
    };
    for (const [k, v] of Object.entries(blocks)) {
      const targetKey = rename[k] || k;
      if (k === 'description') {
        // Convert {{ metadata.get('description', expr) }} fallback expression into a plain {title}/{year} string
        const exprMatch = v.match(/metadata\.get\(\s*['"]description['"]\s*,\s*([\s\S]*?)\)\s*-?\}\}/);
        if (exprMatch) {
          const expr = exprMatch[1]
            .replace(/metadata\.get\(\s*['"]title['"]\s*\)/g, "'{title}'")
            .replace(/\byear\b/g, "'{year}'");
          const parts = [...expr.matchAll(/(['"])((?:\\.|(?!\1)[\s\S])*)\1/g)].map((m) =>
            m[2].replace(/\\'/g, "'").replace(/\\"/g, '"')
          );
          if (parts.length > 0) {
            strings[targetKey] = parts.join('');
            continue;
          }
        }
      }
      strings[targetKey] = normalizeUiString(v, lang, latestYear);
    }
  }

  // 3. base_ebook.html
  const baseEbookHtml = readIfExists(path.join(langDir, 'base_ebook.html'));
  if (baseEbookHtml) {
    const blocks = extractBlocks(baseEbookHtml);
    const rename = {
      title: 'ebook_page_title',
      intro_title: 'ebook_intro_title',
      intro_sub_title: 'ebook_intro_sub_title',
      about_title: 'ebook_about_title',
      description: 'ebook_description',
      spine_title: 'ebook_spine_title',
      twitter_image_alt: 'ebook_twitter_image_alt',
    };
    for (const [k, v] of Object.entries(blocks)) {
      const targetKey = rename[k] || k;
      strings[targetKey] = normalizeUiString(v, lang, latestYear);
    }
  }

  // 4. error.html
  const errorHtml = readIfExists(path.join(langDir, 'error.html'));
  if (errorHtml) {
    const blocks = extractBlocks(errorHtml);
    for (const [k, v] of Object.entries(blocks)) {
      strings[k] = normalizeUiString(v, lang, latestYear);
    }
    const macros = extractMacros(errorHtml);
    for (const [k, v] of Object.entries(macros)) {
      strings[k] = normalizeUiString(v, lang, latestYear);
    }
    const statusCodes = extractJinjaDict(errorHtml, 'localizedStatusCode');
    for (const [code, label] of Object.entries(statusCodes)) {
      strings[`error_status_${code}`] = label;
    }
    const errMessages = extractJinjaDict(errorHtml, 'localizedErrorMessage');
    for (const [key, msg] of Object.entries(errMessages)) {
      strings[`error_message_${normalizeErrorKey(key)}`] = msg;
    }
  }

  // 5. search.html
  const searchHtml = readIfExists(path.join(langDir, 'search.html'));
  if (searchHtml) {
    const blocks = extractBlocks(searchHtml);
    const rename = {
      title: 'search_page_title',
      description: 'search_description',
      twitter_image_alt: 'search_twitter_image_alt',
    };
    for (const [k, v] of Object.entries(blocks)) {
      const targetKey = rename[k] || k;
      strings[targetKey] = normalizeUiString(v, lang, latestYear);
    }
  }

  // 6. Per-year overrides + methodology pages
  let methodologyCount = 0;
  let accessibilityCount = 0;

  for (const year of years) {
    const yearDir = path.join(langDir, year);
    const yearBaseHtml = readIfExists(path.join(yearDir, 'base.html'));
    const yearBlocks = yearBaseHtml ? extractBlocks(yearBaseHtml) : {};
    const override = {};

    for (const key of YEAR_BASE_BLOCKS) {
      if (Object.prototype.hasOwnProperty.call(yearBlocks, key)) {
        let value = yearBlocks[key];
        if (key === 'foreword') {
          value = resolveJinjaContent(value, { lang, year, blocks: yearBlocks, yearBlocks });
        } else {
          value = normalizeUiString(value, lang, year);
        }
        override[key] = value;
      }
    }

    // Extract page-scoped strings from latest year (or fill if missing)
    const indexHtml = readIfExists(path.join(yearDir, 'index.html'));
    if (indexHtml && year === latestYear) {
      const blocks = extractBlocks(indexHtml);
      const rename = {
        title: 'index_title_page',
        description: 'index_description',
        twitter_image_alt: 'index_twitter_image_alt',
      };
      for (const [k, v] of Object.entries(blocks)) {
        strings[rename[k] || k] = normalizeUiString(v, lang, year);
      }
    }

    const contribHtml = readIfExists(path.join(yearDir, 'contributors.html'));
    if (contribHtml) {
      if (year === latestYear) {
        const blocks = extractBlocks(contribHtml);
        const rename = {
          title: 'contributors_title_page',
          description: 'contributors_description',
        };
        for (const [k, v] of Object.entries(blocks)) {
          strings[rename[k] || k] = normalizeUiString(v, lang, year);
        }
      }
      const foundPlurals = extractPlurals(contribHtml);
      for (const [pk, pv] of Object.entries(foundPlurals)) {
        if (!plurals[pk]) plurals[pk] = pv;
      }
    }

    const tocHtml = readIfExists(path.join(yearDir, 'table_of_contents.html'));
    if (tocHtml && year === latestYear) {
      const blocks = extractBlocks(tocHtml);
      const rename = {
        title: 'toc_title_page',
        description: 'toc_description',
        twitter_image_alt: 'toc_twitter_image_alt',
      };
      for (const [k, v] of Object.entries(blocks)) {
        strings[rename[k] || k] = normalizeUiString(v, lang, year);
      }
    }

    // 7. methodology.html -> content-pages/<lang>/<year>/methodology.md
    const methodologyHtml = readIfExists(path.join(yearDir, 'methodology.html'));
    if (methodologyHtml) {
      const methBlocks = extractBlocks(methodologyHtml);
      if (methBlocks.callForContributorsLink && !override.call_for_contributors_link) {
        override.call_for_contributors_link = resolveJinjaContent(methBlocks.callForContributorsLink, {
          lang,
          year,
          blocks: methBlocks,
          yearBlocks,
        }).trim();
      }

      const frontmatter = {
        lang,
        year,
      };
      for (const metaKey of METHODOLOGY_META_BLOCKS) {
        if (Object.prototype.hasOwnProperty.call(methBlocks, metaKey)) {
          frontmatter[metaKey] = resolveJinjaContent(methBlocks[metaKey], {
            lang,
            year,
            blocks: methBlocks,
            yearBlocks,
          }).trim();
        }
      }
      if (methBlocks.index) {
        frontmatter.tocHtml = resolveJinjaContent(methBlocks.index, {
          lang,
          year,
          blocks: methBlocks,
          yearBlocks,
        }).trim();
      }

      const bodyRaw = methBlocks.main_content || '';
      const body = resolveJinjaContent(bodyRaw, {
        lang,
        year,
        blocks: methBlocks,
        yearBlocks,
      });

      const outPath = path.join(CONTENT_PAGES_OUT_DIR, lang, year, 'methodology.md');
      writeMarkdownFile(outPath, frontmatter, body);
      methodologyCount += 1;
    }

    if (Object.keys(override).length > 0) {
      yearsOverrides[year] = override;
    }
  }

  // 8. accessibility_statement.html -> content-pages/<lang>/accessibility-statement.md
  const accessibilityHtml = readIfExists(path.join(langDir, 'accessibility_statement.html'));
  if (accessibilityHtml) {
    const a11yBlocks = extractBlocks(accessibilityHtml);
    const frontmatter = { lang };
    for (const metaKey of ['title', 'description', 'twitter_image_alt']) {
      if (Object.prototype.hasOwnProperty.call(a11yBlocks, metaKey)) {
        frontmatter[metaKey] = resolveJinjaContent(a11yBlocks[metaKey], {
          lang,
          year: latestYear,
          blocks: a11yBlocks,
          yearBlocks: yearsOverrides[latestYear] || {},
        }).trim();
      }
    }
    if (a11yBlocks.index) {
      frontmatter.tocHtml = resolveJinjaContent(a11yBlocks.index, {
        lang,
        year: latestYear,
        blocks: a11yBlocks,
        yearBlocks: yearsOverrides[latestYear] || {},
      }).trim();
    }

    const bodyRaw = a11yBlocks.main_content || '';
    const body = resolveJinjaContent(bodyRaw, {
      lang,
      year: latestYear,
      blocks: a11yBlocks,
      yearBlocks: yearsOverrides[latestYear] || {},
    });

    const outPath = path.join(CONTENT_PAGES_OUT_DIR, lang, 'accessibility-statement.md');
    writeMarkdownFile(outPath, frontmatter, body);
    accessibilityCount += 1;
  }

  // Sort keys deterministically for idempotent output
  const sortObj = (obj) =>
    Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));

  const dict = {
    strings: sortObj(strings),
    ...(Object.keys(plurals).length > 0 ? { plurals: sortObj(plurals) } : {}),
    localizedPartTitles: sortObj(localizedPartTitles),
    localizedChapterTitles: sortObj(localizedChapterTitles),
    localizedTeamNames: sortObj(localizedTeamNames),
    localizedTeamRole: sortObj(localizedTeamRole),
    years: sortObj(yearsOverrides),
  };

  fs.mkdirSync(I18N_OUT_DIR, { recursive: true });
  const dictPath = path.join(I18N_OUT_DIR, `${lang}.json`);
  fs.writeFileSync(dictPath, `${JSON.stringify(dict, null, 2)}\n`, 'utf8');

  return {
    lang,
    strings: Object.keys(dict.strings).length,
    parts: Object.keys(dict.localizedPartTitles).length,
    chapters: Object.keys(dict.localizedChapterTitles).length,
    teams: Object.keys(dict.localizedTeamNames).length,
    years: Object.keys(dict.years).length,
    methodologyCount,
    accessibilityCount,
  };
}

function main() {
  const { targetLang } = parseArgs(process.argv.slice(2));
  const langs = targetLang
    ? [targetLang]
    : fs
        .readdirSync(TEMPLATES_DIR)
        .filter(
          (entry) =>
            entry !== 'base' &&
            fs.statSync(path.join(TEMPLATES_DIR, entry)).isDirectory()
        )
        .sort();

  let totalMethodology = 0;
  let totalAccessibility = 0;

  for (const lang of langs) {
    const stats = extractLanguage(lang);
    totalMethodology += stats.methodologyCount;
    totalAccessibility += stats.accessibilityCount;
    console.log(
      `[${stats.lang}] strings=${stats.strings} chapters=${stats.chapters} parts=${stats.parts} teams=${stats.teams} years=${stats.years} methodology=${stats.methodologyCount} accessibility=${stats.accessibilityCount}`
    );
  }

  console.log(
    `Done: ${langs.length} language(s), ${totalMethodology} methodology.md, ${totalAccessibility} accessibility-statement.md`
  );
}

main();
