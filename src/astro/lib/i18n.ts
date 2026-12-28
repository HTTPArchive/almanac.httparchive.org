/**
 * Typed i18n runtime helpers for the Web Almanac Astro site.
 * Compatible with both Astro/Vite and Node.js native TypeScript execution.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  I18nDictionary,
  LanguageConfig,
  LanguagesRegistry,
  YearI18nOverrides,
} from './types.ts';

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));

function resolveAstroDir(): string {
  const candidates = [
    path.resolve(LIB_DIR, '..'),
    path.join(process.cwd(), 'astro'),
    path.join(process.cwd(), 'src', 'astro'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'config', 'languages.json'))) {
      return dir;
    }
  }
  return path.resolve(LIB_DIR, '..');
}

const ASTRO_DIR = resolveAstroDir();
const LANGUAGES_PATH = path.join(ASTRO_DIR, 'config', 'languages.json');
const I18N_DIR = path.join(ASTRO_DIR, 'i18n');

let cachedRegistry: LanguagesRegistry | null = null;
const dictionaryCache = new Map<string, I18nDictionary>();

export function loadLanguagesRegistry(): LanguagesRegistry {
  if (!cachedRegistry) {
    const raw = fs.readFileSync(LANGUAGES_PATH, 'utf8');
    cachedRegistry = JSON.parse(raw) as LanguagesRegistry;
  }
  return cachedRegistry;
}

export function getLanguages(): LanguageConfig[] {
  return loadLanguagesRegistry().languages;
}

export function getLanguage(code: string): LanguageConfig | null {
  if (!code) return null;
  const registry = loadLanguagesRegistry();
  const direct = registry.languages.find((l) => l.code === code);
  if (direct) return direct;

  const lower = code.toLowerCase();
  const ciMatch = registry.languages.find((l) => l.code.toLowerCase() === lower);
  if (ciMatch) return ciMatch;

  const aliasTarget = registry.aliases[lower];
  if (aliasTarget) {
    return registry.languages.find((l) => l.code === aliasTarget) ?? null;
  }
  return null;
}

function resolveCanonicalLang(lang: string): string {
  const registry = loadLanguagesRegistry();
  return getLanguage(lang)?.code ?? registry.defaultLanguage;
}

export function getDictionary(lang: string): I18nDictionary {
  const canonical = resolveCanonicalLang(lang);
  const cached = dictionaryCache.get(canonical);
  if (cached) return cached;

  const dictPath = path.join(I18N_DIR, `${canonical}.json`);
  const fallbackLang = loadLanguagesRegistry().defaultLanguage;
  const fileToRead = fs.existsSync(dictPath)
    ? dictPath
    : path.join(I18N_DIR, `${fallbackLang}.json`);

  const dict = JSON.parse(fs.readFileSync(fileToRead, 'utf8')) as I18nDictionary;
  dictionaryCache.set(canonical, dict);
  return dict;
}

function interpolate(
  template: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return template;
  return template.replace(
    /\{\{\s*(\w+)\s*\}\}|\{(\w+)\}/g,
    (match, doubleKey: string | undefined, singleKey: string | undefined) => {
      const key = doubleKey ?? singleKey;
      if (key && Object.prototype.hasOwnProperty.call(vars, key)) {
        return String(vars[key]);
      }
      return match;
    }
  );
}

/**
 * Translate a UI string key with automatic fallback to `en` and `{var}` / `{{ var }}` interpolation.
 */
export function t(
  lang: string,
  key: string,
  vars?: Record<string, string | number>
): string {
  const dict = getDictionary(lang);
  const defaultLang = loadLanguagesRegistry().defaultLanguage;

  let template: string | undefined;
  if (Object.prototype.hasOwnProperty.call(dict.strings, key)) {
    template = dict.strings[key];
  } else if (resolveCanonicalLang(lang) !== defaultLang) {
    const fallbackDict = getDictionary(defaultLang);
    if (Object.prototype.hasOwnProperty.call(fallbackDict.strings, key)) {
      template = fallbackDict.strings[key];
    }
  }

  return interpolate(template ?? key, vars);
}

/**
 * Retrieve a per-year i18n override with automatic fallback to `en`.
 */
export function getYearOverride(
  lang: string,
  year: string,
  key: keyof YearI18nOverrides | string
): unknown {
  const canonical = resolveCanonicalLang(lang);
  const defaultLang = loadLanguagesRegistry().defaultLanguage;

  const langVal = getDictionary(canonical).years?.[year]?.[key];
  if (langVal !== undefined && langVal !== '') return langVal;

  if (canonical !== defaultLang) {
    const fallbackVal = getDictionary(defaultLang).years?.[year]?.[key];
    if (fallbackVal !== undefined) return fallbackVal;
  }

  return undefined;
}

export function getLocalizedPartTitle(lang: string, partKey: string): string {
  const dict = getDictionary(lang);
  if (dict.localizedPartTitles?.[partKey]) return dict.localizedPartTitles[partKey];

  const defaultLang = loadLanguagesRegistry().defaultLanguage;
  const fallback = getDictionary(defaultLang).localizedPartTitles?.[partKey];
  return fallback ?? partKey;
}

export function getLocalizedChapterTitle(
  lang: string,
  slug: string,
  year?: string
): string {
  if (slug === 'http' && (year === '2019' || year === '2020')) {
    return 'HTTP/2';
  }

  const dict = getDictionary(lang);
  if (dict.localizedChapterTitles?.[slug]) {
    return dict.localizedChapterTitles[slug];
  }

  const defaultLang = loadLanguagesRegistry().defaultLanguage;
  const fallback = getDictionary(defaultLang).localizedChapterTitles?.[slug];
  return fallback ?? slug;
}

export function getLocalizedTeamName(lang: string, teamId: string): string {
  const dict = getDictionary(lang);
  if (dict.localizedTeamNames?.[teamId]) return dict.localizedTeamNames[teamId];

  const defaultLang = loadLanguagesRegistry().defaultLanguage;
  const fallback = getDictionary(defaultLang).localizedTeamNames?.[teamId];
  return fallback ?? teamId;
}

export function getLocalizedTeamRole(lang: string, teamId: string): string {
  const dict = getDictionary(lang);
  if (dict.localizedTeamRole?.[teamId]) return dict.localizedTeamRole[teamId];

  const defaultLang = loadLanguagesRegistry().defaultLanguage;
  const fallback = getDictionary(defaultLang).localizedTeamRole?.[teamId];
  return fallback ?? teamId;
}

/**
 * Format a plural form using `Intl.PluralRules`.
 */
export function formatPlural(
  lang: string,
  count: number,
  forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }
): string {
  const locale = resolveCanonicalLang(lang);
  const rule = new Intl.PluralRules(locale).select(count);
  return forms[rule] ?? forms.other;
}

/**
 * Format a list of strings using `Intl.ListFormat`.
 */
export function formatList(
  lang: string,
  items: string[],
  style: Intl.ListFormatStyle = 'long'
): string {
  const locale = resolveCanonicalLang(lang);
  const formatter = new Intl.ListFormat(locale, { style, type: 'conjunction' });
  return formatter.format(items);
}

/**
 * Sort strings according to locale collation rules (replaces legacy `accentless_sort`).
 */
export function sortByLocale(lang: string, entries: string[]): string[] {
  const locale = resolveCanonicalLang(lang);
  const collator = new Intl.Collator(locale, { sensitivity: 'base' });
  return [...entries].sort((a, b) => collator.compare(a, b));
}

/**
 * Format an ISO date string using `Intl.DateTimeFormat` pinned to UTC.
 */
export function formatDate(
  lang: string,
  isoDate: string,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
): string {
  const locale = resolveCanonicalLang(lang);
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone: 'UTC',
  }).format(date);
}
