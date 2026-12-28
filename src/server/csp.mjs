/**
 * Route-specific Content-Security-Policy and security headers.
 * Mirrors the Python Flask-Talisman policies while adding 'wasm-unsafe-eval'
 * on /<lang>/search for Pagefind WebAssembly execution.
 */

export const DEFAULT_CSP = {
  'default-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'script-src': [
    "'self'",
    '*.google-analytics.com',
    'www.googletagmanager.com',
    "'unsafe-inline'",
    "'wasm-unsafe-eval'",
  ],
  'font-src': ["'self'"],
  'connect-src': [
    "'self'",
    'webmention.io',
    'discuss.httparchive.org',
    '*.google-analytics.com',
    'www.googletagmanager.com',
  ],
  'img-src': ["'self'", 'https:', 'data:'],
  'frame-src': [
    "'self'",
    'docs.google.com',
    'www.youtube.com',
    'www.googletagmanager.com',
  ],
  'object-src': ["'self'"],
  'base-uri': ["'none'"],
};

export const SEARCH_CSP = {
  'default-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'script-src': [
    "'self'",
    '*.google-analytics.com',
    'www.googletagmanager.com',
    "'unsafe-inline'",
    "'wasm-unsafe-eval'",
  ],
  'font-src': ["'self'"],
  'connect-src': [
    "'self'",
    '*.google-analytics.com',
    'syndicatedsearch.goog',
    'www.googletagmanager.com',
    '*.adtrafficquality.google',
  ],
  'img-src': [
    "'self'",
    '*.google-analytics.com',
    'www.google.com',
    'www.googletagmanager.com',
    'www.googleapis.com',
    '*.google.com',
    '*.gstatic.com',
    'ssl.gstatic.com',
    '*.adtrafficquality.google',
    'data:',
  ],
  'frame-src': [
    "'self'",
    'cse.google.com',
    'syndicatedsearch.goog',
    'www.googletagmanager.com',
    '*.adtrafficquality.google',
  ],
  'object-src': ["'none'"],
  'base-uri': ["'none'"],
};

export const STORIES_CSP = {
  'default-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
  'script-src': [
    "'self'",
    'cdn.ampproject.org',
    '*.google-analytics.com',
    'www.googletagmanager.com',
  ],
  'font-src': ["'self'", 'fonts.gstatic.com'],
  'connect-src': [
    "'self'",
    'discuss.httparchive.org',
    '*.google-analytics.com',
    'www.googletagmanager.com',
    'cdn.ampproject.org',
  ],
  'img-src': ["'self'", 'https:', 'data:'],
  'frame-src': [
    "'self'",
    'docs.google.com',
    'www.youtube.com',
    'www.googletagmanager.com',
  ],
  'frame-ancestors': ['*'],
  'object-src': ["'none'"],
  'base-uri': ["'none'"],
};

export const EMBEDS_CSP = {
  'default-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'", 'www.gstatic.com'],
  'script-src': [
    "'self'",
    'www.gstatic.com',
    '*.google-analytics.com',
    'www.googletagmanager.com',
    "'unsafe-inline'",
  ],
  'font-src': ["'self'"],
  'connect-src': [
    "'self'",
    'webmention.io',
    'discuss.httparchive.org',
    '*.google-analytics.com',
    'www.googletagmanager.com',
  ],
  'img-src': ["'self'", 'https:', 'data:'],
  'frame-src': [
    "'self'",
    'docs.google.com',
    'www.youtube.com',
    'www.googletagmanager.com',
  ],
  'object-src': ["'self'"],
  'base-uri': ["'none'"],
};

export const XML_CSP = {
  'default-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'unsafe-inline'"],
  'img-src': ["'self'", 'data:'],
};

const CSP_BY_ROUTE_TYPE = {
  default: DEFAULT_CSP,
  search: SEARCH_CSP,
  stories: STORIES_CSP,
  embeds: EMBEDS_CSP,
  xml: XML_CSP,
};

export const PERMISSIONS_POLICY =
  'camera=(), geolocation=(), magnetometer=(), microphone=(), payment=(), usb=()';

export const HSTS_VALUE = 'max-age=31556926; includeSubDomains';

/**
 * Serialize a CSP directive map into a header value string.
 * @param {Record<string, string[]>} policy
 * @returns {string}
 */
export function formatCsp(policy) {
  return Object.entries(policy)
    .map(([directive, sources]) => `${directive} ${sources.join(' ')}`)
    .join('; ');
}

/**
 * Return security headers for the given route type.
 * @param {'default' | 'search' | 'stories' | 'embeds' | 'xml'} [routeType='default']
 * @returns {Record<string, string>}
 */
export function getSecurityHeaders(routeType = 'default') {
  const policy = CSP_BY_ROUTE_TYPE[routeType] ?? DEFAULT_CSP;
  const headers = {
    'Content-Security-Policy': formatCsp(policy),
    'Strict-Transport-Security': HSTS_VALUE,
    'X-Content-Type-Options': 'nosniff',
    'Permissions-Policy': PERMISSIONS_POLICY,
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };

  if (routeType !== 'stories' && routeType !== 'search') {
    headers['X-Frame-Options'] = 'SAMEORIGIN';
  }

  return headers;
}
