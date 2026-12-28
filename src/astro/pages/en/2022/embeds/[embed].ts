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

function extractBlock(source: string, blockName: string): string {
  const match = source.match(
    new RegExp(`\\{%\\s*block\\s+${blockName}\\s*%\\}([\\s\\S]*?)\\{%\\s*endblock\\s*%\\}`)
  );
  return match ? match[1].trim() : '';
}

export const GET: APIRoute = ({ params }) => {
  const embed = params.embed || '';
  const templatePath = path.join(ASTRO_ROOT, 'legacy', 'en', '2022', 'embeds', `${embed}.html`);
  if (!fs.existsSync(templatePath)) {
    return new Response('Embed not found', { status: 404 });
  }

  const raw = fs.readFileSync(templatePath, 'utf-8');
  const title = extractBlock(raw, 'title') || 'Web Almanac Embed';
  const description = extractBlock(raw, 'description') || '';
  const body = extractBlock(raw, 'body').replace(/\s*nonce="\{\{\s*csp_nonce\(\)\s*\}\}"/g, '');

  const html = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description.replaceAll('"', '&quot;')}" />
    <meta name="robots" content="indexifembedded" />
    <style>
      main {
        width: 600px;
        max-width: 100%;
        overflow: scroll;
      }
    </style>
  </head>
  <body data-pagefind-ignore>
    <main>
      ${body}
    </main>
  </body>
</html>
`;

  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};
