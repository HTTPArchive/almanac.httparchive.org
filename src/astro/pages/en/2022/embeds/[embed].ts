import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { ASTRO_ROOT } from '../../../../lib/content-index.ts';

const EMBEDS = [
  'structured-data-sankey',
  'structured-data-relationships-sankey',
] as const;

export const getStaticPaths: GetStaticPaths = () => {
  return EMBEDS.map((embed) => ({ params: { embed } }));
};

export const GET: APIRoute = ({ params }) => {
  const embed = params.embed || '';
  const templatePath = path.join(ASTRO_ROOT, 'legacy', 'en', '2022', 'embeds', `${embed}.html`);
  if (!fs.existsSync(templatePath)) {
    return new Response('Embed not found', { status: 404 });
  }

  const html = fs.readFileSync(templatePath, 'utf-8');
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};
