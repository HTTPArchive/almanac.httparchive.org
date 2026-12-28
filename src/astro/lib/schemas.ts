import { z } from 'zod';

/**
 * Zod schemas matching the shared contracts in `src/astro/lib/types.ts`.
 */

export const textDirectionSchema = z.enum(['ltr', 'rtl']);

export const chapterOutlineConfigSchema = z.object({
  part: z.string(),
  chapter_number: z.string(),
  title: z.string(),
  slug: z.string(),
  hero_dir: z.string().optional(),
  todo: z.boolean().optional(),
});

export const outlinePartSchema = z.object({
  part: z.string(),
  part_number: z.string(),
  chapters: z.array(chapterOutlineConfigSchema),
});

export const yearSettingsSchema = z.object({
  is_live: z.boolean(),
  supported_languages: z.array(z.string()),
  ebook_languages: z.array(z.string()),
});

export const teamMetaSchema = z.object({
  name: z.string(),
});

export const contributorRecordSchema = z.object({
  name: z.string(),
  twitter: z.string().optional(),
  mastodon: z.string().optional(),
  bluesky: z.string().optional(),
  github: z.string().optional(),
  linkedin: z.string().optional(),
  website: z.string().optional(),
  tagline: z.string().optional(),
  avatar_url: z.string().optional(),
  teams: z.record(z.string(), z.array(z.string())),
});

export const yearContributorSchema = contributorRecordSchema
  .omit({ teams: true })
  .extend({
    id: z.string(),
    teams: z.array(z.string()),
    avatar_url: z.string(),
  });

export const yearConfigSchema = z.object({
  year: z.string(),
  settings: z.array(yearSettingsSchema),
  outline: z.array(outlinePartSchema),
  teams: z.record(z.string(), teamMetaSchema),
  contributors: z.record(z.string(), yearContributorSchema),
});

export const fileDateInfoSchema = z.object({
  date_published: z.string(),
  date_modified: z.string(),
  hash: z.string().optional(),
  size: z.number().optional(),
});

const stringArrayCoerceSchema = z.preprocess((val) => {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed || trimmed === '[]') return [];
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    }
    return [trimmed];
  }
  return [];
}, z.array(z.string()));

const booleanCoerceSchema = z.preprocess((val) => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (lower === 'true') return true;
    if (lower === 'false') return false;
  }
  return val;
}, z.boolean().optional());

export const chapterFrontmatterSchema = z
  .object({
    title: z.string().default(''),
    description: z.string().default(''),
    chapter_number: z.coerce.number().finite().default(0),
    chapter: z.string().default(''),
    authors: stringArrayCoerceSchema.default([]),
    reviewers: stringArrayCoerceSchema.default([]),
    analysts: stringArrayCoerceSchema.default([]),
    editors: stringArrayCoerceSchema.default([]),
    translators: stringArrayCoerceSchema.default([]),
    discuss: z.string().optional(),
    results: z.string().optional(),
    doi: z.string().optional(),
    hero_alt: z.string().optional(),
    unedited: booleanCoerceSchema,
    featured_quote: z.string().optional(),
    featured_stat_1: z.string().optional(),
    featured_stat_label_1: z.string().optional(),
    featured_stat_2: z.string().optional(),
    featured_stat_label_2: z.string().optional(),
    featured_stat_3: z.string().optional(),
    featured_stat_label_3: z.string().optional(),
  })
  .passthrough();

export const figureMarkupPropsSchema = z.object({
  id: z.coerce.number().int().nonnegative(),
  image: z.string().optional(),
  link: z.string().optional(),
  video: z.string().optional(),
  gif: z.string().optional(),
  iframe: z.string().optional(),
  caption: z.string().optional(),
  alt: z.string().optional(),
  description: z.string().optional(),
  chart_url: z.string().optional(),
  sheets_gid: z.string().optional(),
  sql_file: z.string().optional(),
  width: z.union([z.number(), z.string()]).optional(),
  height: z.union([z.number(), z.string()]).optional(),
  video_width: z.union([z.number(), z.string()]).optional(),
  video_height: z.union([z.number(), z.string()]).optional(),
  gif_width: z.union([z.number(), z.string()]).optional(),
  gif_height: z.union([z.number(), z.string()]).optional(),
  data_width: z.union([z.number(), z.string()]).optional(),
  data_height: z.union([z.number(), z.string()]).optional(),
  content: z.string().optional(),
  classes: z.string().optional(),
  ebook: z.boolean().optional(),
});

export const figureLinkPropsSchema = z.object({
  id: z.coerce.number().int().nonnegative(),
  caption: z.string().optional(),
  sheets_gid: z.string().optional(),
  sql_file: z.string().optional(),
  image: z.string().optional(),
  ebook: z.boolean().optional(),
});

export type YearConfigInput = z.input<typeof yearConfigSchema>;
export type ContributorRecordInput = z.input<typeof contributorRecordSchema>;
export type FileDateInfoInput = z.input<typeof fileDateInfoSchema>;
export type ChapterFrontmatterInput = z.input<typeof chapterFrontmatterSchema>;
export type FigureMarkupPropsInput = z.input<typeof figureMarkupPropsSchema>;
export type FigureLinkPropsInput = z.input<typeof figureLinkPropsSchema>;
