/**
 * Entrypoint for the pure Node.js 24 HTTP server for almanac.httparchive.org.
 * Exports createServer() and handleRequest() for testing without open ports.
 */

import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { createRequestHandler, handleRequest } from './router.mjs';

export { handleRequest };

/**
 * Create a Node.js HTTP server configured with the Almanac router.
 * @param {object} [options]
 * @param {string} [options.distDir]
 * @param {object} [options.config]
 * @returns {import('node:http').Server}
 */
export function createServer(options = {}) {
  const handler = createRequestHandler(options);
  return http.createServer(handler);
}

const isMainModule =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  const port = Number(process.env.PORT) || 8080;
  const server = createServer();
  server.listen(port, '0.0.0.0', () => {
    console.log(`Web Almanac server listening on http://0.0.0.0:${port}`);
  });
}
