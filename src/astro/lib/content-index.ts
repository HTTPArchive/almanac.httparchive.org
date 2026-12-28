import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  ChapterOutlineConfig,
  ContentIndex,
  ContributorRecord,
  FileDateInfo,
  LanguageConfig,
  LanguagesRegistry,
  YearConfig,
  YearContributor,
} from './types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveSrcRoot(): string {
  const candidates = [
    path.resolve(__dirname, '../..'),
    process.cwd(),
    path.join(process.cwd(), 'src'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'astro', 'config', 'languages.json'))) {
      return dir;
    }
  }
  return path.resolve(__dirname, '../..');
}

export const SRC_ROOT = resolveSrcRoot();
export const ASTRO_ROOT = path.join(SRC_ROOT, 'astro');
export const CONFIG_DIR = path.join(SRC_ROOT, 'config');
export const CONTENT_DIR = path.join(SRC_ROOT, 'content');
export const CONTENT_PAGES_DIR = path.join(ASTRO_ROOT, 'content-pages');
export const TEMPLATES_DIR = path.join(SRC_ROOT, 'templates');

const DEFAULT_YEAR = '2025';
const DEFAULT_AVATAR_FOLDER_PATH = '/static/images/avatars/';
const AVATARS_NUMBER = 15;

/**
 * Deterministic FNV-1a 32-bit hash for assigning a default avatar index
 * in [0, AVATARS_NUMBER - 1] when a contributor lacks `avatar_url`.
 */
function deterministicAvatarUrl(contributorId: string): string {
  let hash = 2166136261;
  for (let i = 0; i < contributorId.length; i += 1) {
    hash ^= contributorId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const index = (hash >>> 0) % AVATARS_NUMBER;
  return `${DEFAULT_AVATAR_FOLDER_PATH}${index}.jpg`;
}

function readJsonFile<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

function isLiveYear(yearConfig: { settings?: Array<{ is_live?: boolean }> }): boolean {
  return Boolean(yearConfig.settings?.some((s) => s.is_live === true));
}

function loadLanguagesRegistry(): LanguagesRegistry {
  const registryPath = path.join(ASTRO_ROOT, 'config', 'languages.json');
  return readJsonFile<LanguagesRegistry>(registryPath);
}

interface RawYearConfig {
  settings: YearConfig['settings'];
  outline: YearConfig['outline'];
  teams: YearConfig['teams'];
}

function buildContentIndex(): ContentIndex {
  const registry = loadLanguagesRegistry();
  const languageMap = new Map<string, LanguageConfig>();
  for (const lang of registry.languages) {
    languageMap.set(lang.code, lang);
  }

  const timestamps: Record<string, FileDateInfo> = fs.existsSync(
    path.join(CONFIG_DIR, 'last_updated.json')
  )
    ? readJsonFile<Record<string, FileDateInfo>>(path.join(CONFIG_DIR, 'last_updated.json'))
    : {};

  const allContributors: Record<string, ContributorRecord> = fs.existsSync(
    path.join(CONFIG_DIR, 'contributors.json')
  )
    ? readJsonFile<Record<string, ContributorRecord>>(path.join(CONFIG_DIR, 'contributors.json'))
    : {};

  const configFiles = fs
    .readdirSync(CONFIG_DIR)
    .filter((file) => /^\d{4}\.json$/.test(file))
    .sort();

  const supportedYears: string[] = [];
  const yearConfigs = new Map<string, YearConfig>();
  const supportedLanguagesByYear = new Map<string, LanguageConfig[]>();
  const chapterConfigMap = new Map<string, Map<string, ChapterOutlineConfig>>();
  const orderedDoneChapters = new Map<string, ChapterOutlineConfig[]>();

  for (const file of configFiles) {
    const year = file.slice(0, 4);
    const raw = readJsonFile<RawYearConfig>(path.join(CONFIG_DIR, file));
    if (!isLiveYear(raw)) {
      continue;
    }

    supportedYears.push(year);

    // Resolve contributors for this year
    const yearContributors: Record<string, YearContributor> = {};
    for (const [id, record] of Object.entries(allContributors)) {
      const yearTeams = record.teams?.[year];
      if (!yearTeams) {
        continue;
      }
      yearContributors[id] = {
        id,
        name: record.name,
        twitter: record.twitter,
        mastodon: record.mastodon,
        bluesky: record.bluesky,
        github: record.github,
        linkedin: record.linkedin,
        website: record.website,
        tagline: record.tagline,
        teams: yearTeams,
        avatar_url: record.avatar_url || deterministicAvatarUrl(id),
      };
    }

    const yearConfig: YearConfig = {
      year,
      settings: raw.settings,
      outline: raw.outline,
      teams: raw.teams,
      contributors: yearContributors,
    };
    yearConfigs.set(year, yearConfig);

    // Resolve supported languages for this year
    const langCodes: string[] = [];
    for (const s of raw.settings ?? []) {
      for (const code of s.supported_languages ?? []) {
        if (!langCodes.includes(code)) {
          langCodes.push(code);
        }
      }
    }
    const langObjs = langCodes
      .map((code) => languageMap.get(code))
      .filter((l): l is LanguageConfig => Boolean(l));
    supportedLanguagesByYear.set(year, langObjs);

    // Index chapters in outline
    const slugMap = new Map<string, ChapterOutlineConfig>();
    const doneList: ChapterOutlineConfig[] = [];
    for (const part of raw.outline ?? []) {
      for (const chapter of part.chapters ?? []) {
        slugMap.set(chapter.slug, chapter);
        if (!chapter.todo) {
          doneList.push(chapter);
        }
      }
    }
    chapterConfigMap.set(year, slugMap);
    orderedDoneChapters.set(year, doneList);
  }

  // Index all chapter markdown files on disk: src/content/<lang>/<year>/<slug>.md
  const chapterFilesSet = new Set<string>();
  const allChapterFiles: Array<{ lang: string; year: string; slug: string; filePath: string }> = [];

  if (fs.existsSync(CONTENT_DIR)) {
    const langDirs = fs.readdirSync(CONTENT_DIR, { withFileTypes: true });
    for (const langEntry of langDirs) {
      if (!langEntry.isDirectory()) continue;
      const lang = langEntry.name;
      const langPath = path.join(CONTENT_DIR, lang);
      const yearDirs = fs.readdirSync(langPath, { withFileTypes: true });
      for (const yearEntry of yearDirs) {
        if (!yearEntry.isDirectory()) continue;
        const year = yearEntry.name;
        if (!yearConfigs.has(year)) continue;
        const yearPath = path.join(langPath, year);
        const slugMap = chapterConfigMap.get(year);
        const files = fs.readdirSync(yearPath, { withFileTypes: true });
        for (const fileEntry of files) {
          if (!fileEntry.isFile() || !fileEntry.name.endsWith('.md')) continue;
          const slug = fileEntry.name.slice(0, -3);
          const cfg = slugMap?.get(slug);
          if (!cfg || cfg.todo) continue;
          const filePath = path.join(yearPath, fileEntry.name);
          chapterFilesSet.add(`${lang}/${year}/${slug}`);
          allChapterFiles.push({ lang, year, slug, filePath });
        }
      }
    }
  }

  allChapterFiles.sort((a, b) => {
    if (a.year !== b.year) return a.year.localeCompare(b.year);
    if (a.lang !== b.lang) return a.lang.localeCompare(b.lang);
    return a.slug.localeCompare(b.slug);
  });

  function resolveLanguage(code: string): LanguageConfig | null {
    if (!code) return null;
    const direct = languageMap.get(code);
    if (direct) return direct;
    const aliased = registry.aliases?.[code.toLowerCase()];
    if (aliased) {
      return languageMap.get(aliased) ?? null;
    }
    return null;
  }

  function hasYearPage(lang: string, year: string, page: string): boolean {
    const yearConfig = yearConfigs.get(year);
    if (!yearConfig) return false;
    const langList = supportedLanguagesByYear.get(year) ?? [];
    if (!langList.some((l) => l.code === lang)) return false;

    if (page === 'home' || page === 'index' || page === 'table-of-contents' || page === 'contributors') {
      return true;
    }
    if (page === 'ebook') {
      return Boolean(yearConfig.settings?.some((s) => s.ebook_languages?.includes(lang)));
    }
    if (page === 'methodology') {
      const mdPath = path.join(CONTENT_PAGES_DIR, lang, year, 'methodology.md');
      if (fs.existsSync(mdPath)) return true;
      const htmlPath = path.join(TEMPLATES_DIR, lang, year, 'methodology.html');
      return fs.existsSync(htmlPath);
    }
    const mdPath = path.join(CONTENT_PAGES_DIR, lang, year, `${page}.md`);
    if (fs.existsSync(mdPath)) return true;
    const htmlPath = path.join(TEMPLATES_DIR, lang, year, `${page.replaceAll('-', '_')}.html`);
    return fs.existsSync(htmlPath);
  }

  function hasLangPage(lang: string, page: string): boolean {
    if (!languageMap.has(lang)) return false;
    if (page === 'search' || page === 'rss') return true;
    if (page === 'accessibility-statement') {
      const mdPath = path.join(CONTENT_PAGES_DIR, lang, 'accessibility-statement.md');
      if (fs.existsSync(mdPath)) return true;
      const htmlPath = path.join(TEMPLATES_DIR, lang, 'accessibility_statement.html');
      return fs.existsSync(htmlPath);
    }
    const mdPath = path.join(CONTENT_PAGES_DIR, lang, `${page}.md`);
    if (fs.existsSync(mdPath)) return true;
    const htmlPath = path.join(TEMPLATES_DIR, lang, `${page.replaceAll('-', '_')}.html`);
    return fs.existsSync(htmlPath);
  }

  function getFileDateInfo(fileKey: string): FileDateInfo {
    const normalizedKey = fileKey.replace(/^templates\//, '');
    const entry = timestamps[normalizedKey] ?? timestamps[fileKey];
    const now = new Date().toISOString();
    if (!entry) {
      return {
        date_published: now,
        date_modified: now,
      };
    }
    return {
      date_published: entry.date_published || now,
      date_modified: entry.date_modified || entry.date_published || now,
      hash: entry.hash,
      size: entry.size,
    };
  }

  const index: ContentIndex = {
    defaultYear: DEFAULT_YEAR,

    getSupportedYears(): string[] {
      return [...supportedYears];
    },

    getPreviousYear(year: string): string | null {
      const idx = supportedYears.indexOf(year);
      if (idx > 0) {
        return supportedYears[idx - 1];
      }
      return null;
    },

    getYearConfig(year: string): YearConfig | null {
      return yearConfigs.get(year) ?? null;
    },

    getSupportedLanguagesForYear(year: string): LanguageConfig[] {
      return [...(supportedLanguagesByYear.get(year) ?? [])];
    },

    getLanguage(code: string): LanguageConfig | null {
      return resolveLanguage(code);
    },

    chapterExists(lang: string, year: string, slug: string): boolean {
      return chapterFilesSet.has(`${lang}/${year}/${slug}`);
    },

    pageExists(lang: string, year: string, page: string): boolean {
      return hasYearPage(lang, year, page);
    },

    langPageExists(lang: string, page: string): boolean {
      return hasLangPage(lang, page);
    },

    getAvailableLanguagesForChapter(year: string, slug: string): LanguageConfig[] {
      const supported = supportedLanguagesByYear.get(year) ?? [];
      return supported.filter((lang) => chapterFilesSet.has(`${lang.code}/${year}/${slug}`));
    },

    getAvailableLanguagesForPage(year: string, page: string): LanguageConfig[] {
      const supported = supportedLanguagesByYear.get(year) ?? [];
      return supported.filter((lang) => hasYearPage(lang.code, year, page));
    },

    getAvailableLanguagesForLangPage(page: string): LanguageConfig[] {
      return registry.languages.filter((lang) => hasLangPage(lang.code, page));
    },

    getAvailableYearsForChapter(lang: string, slug: string): string[] {
      return supportedYears.filter((year) => chapterFilesSet.has(`${lang}/${year}/${slug}`));
    },

    getAvailableYearsForPage(lang: string, page: string): string[] {
      return supportedYears.filter((year) => hasYearPage(lang, year, page));
    },

    getChapterConfig(year: string, slug: string): ChapterOutlineConfig | null {
      return chapterConfigMap.get(year)?.get(slug) ?? null;
    },

    getChapterNextPrev(year: string, slug: string) {
      const list = orderedDoneChapters.get(year) ?? [];
      const idx = list.findIndex((c) => c.slug === slug);
      if (idx === -1) {
        return { prev: null, next: null };
      }
      return {
        prev: idx > 0 ? list[idx - 1] : null,
        next: idx < list.length - 1 ? list[idx + 1] : null,
      };
    },

    getContributorsForYear(year: string): Record<string, YearContributor> {
      return yearConfigs.get(year)?.contributors ?? {};
    },

    getFileDateInfo,

    getEbookSizeInMb(lang: string, year: string): number {
      const key = `/static/pdfs/web_almanac_${year}_${lang}.pdf`;
      const size = timestamps[key]?.size;
      return typeof size === 'number' && Number.isFinite(size) ? Math.trunc(size) : 0;
    },

    getAllChapterFiles() {
      return [...allChapterFiles];
    },
  };

  return index;
}

let cachedIndex: ContentIndex | null = null;

export function getContentIndex(): ContentIndex {
  if (!cachedIndex) {
    cachedIndex = buildContentIndex();
  }
  return cachedIndex;
}

export function getVersionedFilename(assetPath: string): string {
  const info = getContentIndex().getFileDateInfo(assetPath);
  return info.hash ? `${assetPath}?v=${info.hash}` : assetPath;
}

export function readChapterMarkdown(lang: string, year: string, slug: string): string | null {
  const filePath = path.join(CONTENT_DIR, lang, year, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf-8');
}

export function readContentPageMarkdown(
  lang: string,
  year: string | null,
  page: string
): string | null {
  const filePath = year
    ? path.join(CONTENT_PAGES_DIR, lang, year, `${page}.md`)
    : path.join(CONTENT_PAGES_DIR, lang, `${page}.md`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf-8');
}
