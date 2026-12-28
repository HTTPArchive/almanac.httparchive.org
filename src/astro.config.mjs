import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATIC_SRC_DIR = path.join(__dirname, 'static');
const WEB_VITALS_SRC = path.join(
  __dirname,
  'node_modules',
  'web-vitals',
  'dist',
  'web-vitals.attribution.iife.js'
);
const EXCLUDED_STATIC_DIRS = new Set(['html', 'pdfs']);

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.ics': 'text/calendar; charset=utf-8',
};

/**
 * Serves src/static/ under /static/ during `astro dev` and copies it into
 * dist/static/ during `astro build` (excluding generated static/html and static/pdfs).
 */
function almanacStaticAssets() {
  return {
    name: 'almanac-static-assets',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const urlPath = req.url?.split('?')[0] ?? '';
          if (!urlPath.startsWith('/static/')) {
            return next();
          }
          const relPath = decodeURIComponent(urlPath.slice('/static/'.length));
          const topSegment = relPath.split('/')[0];
          if (EXCLUDED_STATIC_DIRS.has(topSegment)) {
            return next();
          }
          const filePath = path.resolve(STATIC_SRC_DIR, relPath);
          if (!filePath.startsWith(STATIC_SRC_DIR + path.sep)) {
            res.statusCode = 403;
            res.end('Forbidden');
            return;
          }
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
            fs.createReadStream(filePath).pipe(res);
            return;
          }
          if (urlPath === '/static/js/web-vitals.js' && fs.existsSync(WEB_VITALS_SRC)) {
            res.setHeader('Content-Type', MIME_TYPES['.js']);
            fs.createReadStream(WEB_VITALS_SRC).pipe(res);
            return;
          }
          return next();
        });
      },
      'astro:build:done': async ({ dir }) => {
        const outDir = fileURLToPath(dir);
        const outStaticDir = path.join(outDir, 'static');
        await fs.promises.rm(outStaticDir, { recursive: true, force: true });
        await fs.promises.cp(STATIC_SRC_DIR, outStaticDir, {
          recursive: true,
          filter: (src) => {
            const rel = path.relative(STATIC_SRC_DIR, src);
            if (!rel) return true;
            const top = rel.split(path.sep)[0];
            return !EXCLUDED_STATIC_DIRS.has(top);
          },
        });
        const en404 = path.join(outDir, 'en', '404', 'index.html');
        if (fs.existsSync(en404)) {
          await fs.promises.copyFile(en404, path.join(outDir, '404.html'));
        }
        if (fs.existsSync(WEB_VITALS_SRC)) {
          const outWebVitals = path.join(outStaticDir, 'js', 'web-vitals.js');
          await fs.promises.mkdir(path.dirname(outWebVitals), { recursive: true });
          await fs.promises.copyFile(WEB_VITALS_SRC, outWebVitals);
        }
      },
    },
  };
}

export default defineConfig({
  srcDir: './astro',
  publicDir: './astro/public',
  outDir: './dist',
  output: 'static',
  site: 'https://almanac.httparchive.org',
  trailingSlash: 'ignore',
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 8080,
    host: true,
  },
  build: {
    format: 'directory',
    assets: '_astro',
  },
  integrations: [almanacStaticAssets()],
  vite: {
    resolve: {
      alias: {
        '@lib': path.join(__dirname, 'astro/lib'),
        '@components': path.join(__dirname, 'astro/components'),
        '@layouts': path.join(__dirname, 'astro/layouts'),
        '@i18n': path.join(__dirname, 'astro/i18n'),
        '@config': path.join(__dirname, 'astro/config'),
      },
    },
  },
});
