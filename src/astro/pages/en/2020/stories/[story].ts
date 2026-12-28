import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getContentIndex, ASTRO_ROOT } from '../../../../lib/content-index.ts';

const STORIES = [
  'content-distribution',
  'content-publishing',
  'page-content',
  'user-experience',
] as const;

export const getStaticPaths: GetStaticPaths = () => {
  return STORIES.map((story) => ({ params: { story } }));
};

export const GET: APIRoute = ({ params }) => {
  const story = params.story || '';
  const filename = `${story.replaceAll('-', '_')}.html`;
  const templatePath = path.join(ASTRO_ROOT, 'legacy', 'en', '2020', 'stories', filename);
  if (!fs.existsSync(templatePath)) {
    return new Response('Story not found', { status: 404 });
  }

  const index = getContentIndex();
  const dateInfo = index.getFileDateInfo(`templates/en/2020/stories/${filename}`);
  let html = fs.readFileSync(templatePath, 'utf-8');

  html = html
    .replaceAll('{{ date_published }}', dateInfo.date_published)
    .replaceAll('{{ date_modified }}', dateInfo.date_modified)
    .replace(
      /\{\{\s*url_for\(\s*'contributors'\s*,\s*year=year\s*,\s*lang=lang\s*,\s*_anchor='([^']+)'\s*\)\s*\}\}/g,
      '/en/2020/contributors#$1'
    )
    .replace(
      /\{\{\s*url_for\(\s*'contributors'\s*,\s*year=year\s*,\s*lang=lang\s*\)\s*\}\}/g,
      '/en/2020/contributors'
    )
    .replace(
      /\{\{\s*url_for\(\s*'home'\s*,\s*year=year\s*,\s*lang=lang\s*\)\s*\}\}/g,
      '/en/2020/'
    )
    .replace(
      /\{\{\s*url_for\(\s*'table_of_contents'\s*,\s*year=year\s*,\s*lang=lang\s*\)\s*\}\}/g,
      '/en/2020/table-of-contents'
    )
    .replace(
      /\{\{\s*url_for\(\s*'chapter'\s*,\s*year=year\s*,\s*lang=lang\s*,\s*chapter='([^']+)'\s*\)\s*\}\}/g,
      '/en/2020/$1'
    )
    .replace(/nonce="\{\{\s*csp_nonce\(\)\s*\}\}"/g, '');

  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};
