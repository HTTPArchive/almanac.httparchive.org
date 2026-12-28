/**
 * Shared TypeScript contracts for the Web Almanac Astro migration (Stage 1A).
 * All specialist modules import their data shapes from this single file.
 */

export type TextDirection = 'ltr' | 'rtl';
export type RenderMode = 'web' | 'ebook';
export type EbookVariant = 'default' | 'print' | 'printer' | 'cover';

export interface LanguageConfig {
  code: string;
  localName: string;
  dir: TextDirection;
  aliases?: string[];
}

export interface LanguagesRegistry {
  defaultLanguage: string;
  languages: LanguageConfig[];
  /** Maps lower-cased incoming locale tags (e.g. "zh-hant") to canonical code (e.g. "zh-TW"). */
  aliases: Record<string, string>;
}

export interface ChapterOutlineConfig {
  part: string;
  chapter_number: string;
  title: string;
  slug: string;
  hero_dir?: string;
  todo?: boolean;
}

export interface OutlinePart {
  part: string;
  part_number: string;
  chapters: ChapterOutlineConfig[];
}

export interface YearSettings {
  is_live: boolean;
  supported_languages: string[];
  ebook_languages: string[];
}

export interface TeamMeta {
  name: string;
}

export interface ContributorRecord {
  name: string;
  twitter?: string;
  mastodon?: string;
  bluesky?: string;
  github?: string;
  linkedin?: string;
  website?: string;
  tagline?: string;
  avatar_url?: string;
  /** Map of year -> list of team role IDs (e.g. { "2025": ["authors", "editors"] }). */
  teams: Record<string, string[]>;
}

export interface YearContributor extends Omit<ContributorRecord, 'teams'> {
  id: string;
  teams: string[];
  avatar_url: string;
}

export interface YearConfig {
  year: string;
  settings: YearSettings[];
  outline: OutlinePart[];
  teams: Record<string, TeamMeta>;
  contributors: Record<string, YearContributor>;
}

export interface FileDateInfo {
  date_published: string;
  date_modified: string;
  hash?: string;
  size?: number;
}

export interface ChapterMetadata {
  title: string;
  description: string;
  chapter_number: number;
  chapter: string;
  authors: string[];
  reviewers: string[];
  analysts: string[];
  editors: string[];
  translators: string[];
  discuss?: string;
  results?: string;
  doi?: string;
  hero_alt?: string;
  unedited?: boolean;
  featured_quote?: string;
  featured_stat_1?: string;
  featured_stat_label_1?: string;
  featured_stat_2?: string;
  featured_stat_label_2?: string;
  featured_stat_3?: string;
  featured_stat_label_3?: string;
  /** Additional fields such as `<author>_bio` or custom frontmatter keys. */
  [key: string]: unknown;
}

export interface TocHeading {
  id: string;
  level: number;
  title: string;
  children?: TocHeading[];
}

export interface FigureMarkupProps {
  id: number;
  image?: string;
  link?: string;
  video?: string;
  gif?: string;
  iframe?: string;
  caption?: string;
  alt?: string;
  description?: string;
  chart_url?: string;
  sheets_gid?: string;
  sql_file?: string;
  width?: number | string;
  height?: number | string;
  video_width?: number | string;
  video_height?: number | string;
  gif_width?: number | string;
  gif_height?: number | string;
  data_width?: number | string;
  data_height?: number | string;
  content?: string;
  classes?: string;
  ebook?: boolean;
}

export interface FigureLinkProps {
  id: number;
  caption?: string;
  sheets_gid?: string;
  sql_file?: string;
  image?: string;
  ebook?: boolean;
}

export interface RenderedMarkdownResult {
  html: string;
  toc: TocHeading[];
  metadata: ChapterMetadata;
  figureCount: number;
}

export interface YearI18nOverrides {
  methodology_stat_1?: string;
  methodology_stat_2?: string;
  total_websites?: string;
  dataset?: string;
  almanacMonthDigit?: string;
  foreword?: string;
  call_for_contributors_link?: string;
  [key: string]: unknown;
}

export interface I18nDictionary {
  /** Flat UI translation strings (e.g. "title", "written_by_before", "figure_sql"). */
  strings: Record<string, string>;
  /** Plural forms for languages needing custom noun phrases (e.g. contributors count). */
  plurals?: Record<string, Record<string, string>>;
  /** Localized part titles keyed by English outline part string. */
  localizedPartTitles: Record<string, string>;
  /** Localized chapter titles keyed by chapter slug. */
  localizedChapterTitles: Record<string, string>;
  /** Localized team names (plural) keyed by team role ID. */
  localizedTeamNames: Record<string, string>;
  /** Localized team roles (singular) keyed by team role ID. */
  localizedTeamRole: Record<string, string>;
  /** Per-year overrides (e.g. foreword HTML, methodology stats). */
  years: Record<string, YearI18nOverrides>;
}

export interface FeaturedChapterItem {
  slug: string;
  title: string;
  quote: string;
  stats: Array<{ stat: string; label: string }>;
  quoteLang: string;
}

export interface ContentIndex {
  defaultYear: string;
  getSupportedYears(): string[];
  getPreviousYear(year: string): string | null;
  getYearConfig(year: string): YearConfig | null;
  getSupportedLanguagesForYear(year: string): LanguageConfig[];
  getLanguage(code: string): LanguageConfig | null;
  chapterExists(lang: string, year: string, slug: string): boolean;
  pageExists(lang: string, year: string, page: string): boolean;
  langPageExists(lang: string, page: string): boolean;
  getAvailableLanguagesForChapter(year: string, slug: string): LanguageConfig[];
  getAvailableLanguagesForPage(year: string, page: string): LanguageConfig[];
  getAvailableLanguagesForLangPage(page: string): LanguageConfig[];
  getAvailableYearsForChapter(lang: string, slug: string): string[];
  getAvailableYearsForPage(lang: string, page: string): string[];
  getChapterConfig(year: string, slug: string): ChapterOutlineConfig | null;
  getChapterNextPrev(year: string, slug: string): {
    prev: ChapterOutlineConfig | null;
    next: ChapterOutlineConfig | null;
  };
  getContributorsForYear(year: string): Record<string, YearContributor>;
  getFileDateInfo(fileKey: string): FileDateInfo;
  getEbookSizeInMb(lang: string, year: string): number;
  getAllChapterFiles(): Array<{ lang: string; year: string; slug: string; filePath: string }>;
}
