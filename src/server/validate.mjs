/**
 * Language, year, chapter validation and legacy path conversion helpers.
 * Dynamically loads languages.json and config/<year>.json relative to import.meta.url.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
export const SRC_ROOT = path.resolve(SERVER_DIR, '..');
export const DEFAULT_CONFIG_DIR = path.join(SRC_ROOT, 'config');
export const DEFAULT_LANGUAGES_FILE = path.join(SRC_ROOT, 'astro', 'config', 'languages.json');
export const DEFAULT_DIST_DIR = path.join(SRC_ROOT, 'dist');

export const DEFAULT_YEAR = '2025';

export const TYPO_CHAPTERS = {
  'http-2': 'http',
  http2: 'http',
  http3: 'http',
  html: 'markup',
  interop: 'interoperability',
  js: 'javascript',
  mobileweb: 'mobile-web',
  pageweight: 'page-weight',
  resourcehints: 'resource-hints',
  'sécurité': 'security',
  thirdparties: 'third-parties',
  'third-party': 'third-parties',
};

let cachedConfig = null;

/**
 * Load and index languages.json and config/<year>.json.
 * @param {object} [options]
 * @param {string} [options.configDir]
 * @param {string} [options.languagesFile]
 * @returns {object}
 */
export function loadConfig(options = {}) {
  const configDir = options.configDir ?? DEFAULT_CONFIG_DIR;
  const languagesFile = options.languagesFile ?? DEFAULT_LANGUAGES_FILE;
  const useCache = !options.configDir && !options.languagesFile;

  if (useCache && cachedConfig) {
    return cachedConfig;
  }

  const languagesRegistry = JSON.parse(fs.readFileSync(languagesFile, 'utf8'));
  const defaultLanguage = languagesRegistry.defaultLanguage || 'en';
  const languageAliases = {};
  for (const [alias, canonical] of Object.entries(languagesRegistry.aliases || {})) {
    languageAliases[alias.toLowerCase()] = canonical;
  }

  const supportedYears = [];
  const supportedLanguages = {};
  const supportedChapters = {};

  const yearFiles = fs
    .readdirSync(configDir)
    .filter((file) => /^\d{4}\.json$/.test(file))
    .sort();

  for (const file of yearFiles) {
    const year = file.slice(0, 4);
    const json = JSON.parse(fs.readFileSync(path.join(configDir, file), 'utf8'));
    const isLive = Array.isArray(json.settings) && json.settings.some((s) => s.is_live === true);
    if (!isLive) continue;

    supportedYears.push(year);

    const langs = [];
    for (const s of json.settings || []) {
      for (const l of s.supported_languages || []) {
        if (!langs.includes(l)) langs.push(l);
      }
    }
    supportedLanguages[year] = langs;

    const chapters = new Set();
    for (const part of json.outline || []) {
      for (const ch of part.chapters || []) {
        if (ch.slug) chapters.add(ch.slug);
      }
    }
    supportedChapters[year] = chapters;
  }

  const config = {
    defaultYear: supportedYears.at(-1) || DEFAULT_YEAR,
    defaultLanguage,
    languageAliases,
    supportedYears,
    supportedLanguages,
    supportedChapters,
  };

  if (useCache) {
    cachedConfig = config;
  }

  return config;
}

/**
 * Parse the Accept-Language header and return the highest-precedence supported language.
 * Mirrors server/validate.py parse_accept_language().
 * @param {string | undefined | null} header
 * @param {string[]} supportedLangs
 * @param {string} [defaultLang='en']
 * @returns {string}
 */
export function parseAcceptLanguage(header, supportedLangs, defaultLang = 'en') {
  if (!header || typeof header !== 'string') {
    return defaultLang;
  }

  // First pass: look for full tags (e.g. en, en-US, zh-CN)
  const fullMatches = [...header.matchAll(/(?:^|\s|,)(\w+-?\w*)/g)].map((m) => m[1]);
  for (const lang of fullMatches.slice(0, 10)) {
    if (supportedLangs.includes(lang)) {
      return lang;
    }
  }

  // Second pass: strip country code and match base language
  const baseMatches = [...header.matchAll(/(?:^|\s|,)(\w+)/g)].map((m) => m[1]);
  for (const lang of baseMatches.slice(0, 10)) {
    if (supportedLangs.includes(lang)) {
      return lang;
    }
  }

  return defaultLang;
}

/**
 * Normalize and validate language + year.
 * Returns { ok: true, lang, year, redirectLang: boolean } or { ok: false, status: 404, error }.
 * @param {string | null | undefined} langArg
 * @param {string | null | undefined} yearArg
 * @param {string | null | undefined} acceptLanguageHeader
 * @param {object} [config]
 */
export function validateLangAndYear(
  langArg,
  yearArg,
  acceptLanguageHeader = undefined,
  config = loadConfig()
) {
  const year = yearArg ?? config.defaultYear;

  if (!config.supportedYears.includes(year)) {
    return { ok: false, status: 404, error: 'Unsupported year requested' };
  }

  const supportedLangs = config.supportedLanguages[year] || [config.defaultLanguage];

  if (langArg !== null && langArg !== undefined) {
    if (supportedLangs.includes(langArg)) {
      return { ok: true, lang: langArg, year, redirectLang: false };
    }

    const lower = langArg.toLowerCase();

    // Case-only mismatch (e.g. EN -> en)
    if (supportedLangs.includes(lower)) {
      return { ok: true, lang: lower, year, redirectLang: true };
    }

    // Alias mapping (e.g. zh-HANT -> zh-TW, zh -> zh-CN)
    const mapped = config.languageAliases[lower];
    if (mapped && supportedLangs.includes(mapped)) {
      return { ok: true, lang: mapped, year, redirectLang: true };
    }

    // Base language fallback (e.g. en-GB -> en)
    const base = lower.split('-')[0];
    if (supportedLangs.includes(base)) {
      return { ok: true, lang: base, year, redirectLang: true };
    }

    return { ok: false, status: 404, error: 'Unsupported language requested' };
  }

  const negotiated = parseAcceptLanguage(
    acceptLanguageHeader,
    supportedLangs,
    config.defaultLanguage
  );
  return { ok: true, lang: negotiated, year, redirectLang: false };
}

/**
 * Validate a chapter slug for a given year.
 * Returns:
 *   { ok: true, chapter }
 *   { ok: false, redirectChapter: string }  (302 redirect target relative to /<lang>/<year>/)
 *   { ok: false, status: 404, error: string }
 * @param {string} chapter
 * @param {string} year
 * @param {object} [config]
 */
export function validateChapter(chapter, year, config = loadConfig()) {
  const yearNum = Number(year);
  const defaultYearNum = Number(config.defaultYear);
  const chaptersForYear =
    yearNum <= defaultYearNum ? config.supportedChapters[year] || new Set() : new Set();

  if (chaptersForYear.has(chapter)) {
    return { ok: true, chapter };
  }

  if (chapter.endsWith('/')) {
    return { ok: false, redirectChapter: chapter.slice(0, -1) };
  }

  if (yearNum > defaultYearNum) {
    return { ok: false, redirectChapter: '' };
  }

  const lower = chapter.toLowerCase();
  if (chaptersForYear.has(lower)) {
    return { ok: false, redirectChapter: lower };
  }

  if (Object.hasOwn(TYPO_CHAPTERS, chapter)) {
    return { ok: false, redirectChapter: TYPO_CHAPTERS[chapter] };
  }

  return { ok: false, status: 404, error: 'Unsupported chapter requested' };
}

/**
 * Convert legacy 2019 image directory names like "02_CSS" or "05_Third_Parties"
 * to canonical slugs ("css", "third-parties").
 * Mirrors server/helpers.py convert_old_image_path().
 * @param {string} folder
 * @returns {string}
 */
export function convertOldImagePath(folder) {
  return folder
    .slice(3)
    .replaceAll('HTTP_2', 'http')
    .replaceAll('http2', 'http')
    .replaceAll('_', '-')
    .toLowerCase();
}
