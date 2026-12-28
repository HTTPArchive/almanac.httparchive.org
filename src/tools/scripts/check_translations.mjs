#!/usr/bin/env node
/**
 * Validate i18n JSON bundles and translated chapter Markdown files.
 *
 * Usage:
 *   node src/tools/scripts/check_translations.mjs [--strict]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '../../..');
const I18N_DIR = path.join(REPO_ROOT, 'src', 'astro', 'i18n');
const CONTENT_DIR = path.join(REPO_ROOT, 'src', 'content');

const STRICT = process.argv.includes('--strict');
const JINJA_TOKEN_RE = /\{\{|\{%/;
const PLACEHOLDER_RE = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;
const FIGURE_MARKUP_RE = /\{\{\s*figure_markup\s*\(/g;

let errorCount = 0;
let warningCount = 0;

function error(message) {
  errorCount += 1;
  console.error(`ERROR: ${message}`);
}

function warn(message) {
  warningCount += 1;
  console.warn(`WARN: ${message}`);
}

/**
 * Extract sorted unique `{var}` placeholder names from a string.
 * @param {string} value
 * @returns {string[]}
 */
function extractPlaceholders(value) {
  const names = new Set();
  for (const match of value.matchAll(PLACEHOLDER_RE)) {
    names.add(match[1]);
  }
  return [...names].sort();
}

/**
 * Flatten an object into dot-delimited key -> string value entries.
 * @param {unknown} node
 * @param {string} prefix
 * @param {Map<string, string>} out
 * @returns {Map<string, string>}
 */
function flattenStrings(node, prefix = '', out = new Map()) {
  if (typeof node === 'string') {
    out.set(prefix, node);
    return out;
  }
  if (node && typeof node === 'object' && !Array.isArray(node)) {
    for (const [key, val] of Object.entries(node)) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      flattenStrings(val, nextKey, out);
    }
  }
  return out;
}

/**
 * Validate whether a Markdown document starts with a valid YAML frontmatter block.
 * @param {string} text
 * @returns {boolean}
 */
function hasFrontmatter(text) {
  return /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.test(text);
}

/**
 * Count occurrences of `{{ figure_markup(` in a Markdown string.
 * @param {string} text
 * @returns {number}
 */
function countFigureMarkups(text) {
  const matches = text.match(FIGURE_MARKUP_RE);
  return matches ? matches.length : 0;
}

function validateI18nJson() {
  if (!fs.existsSync(I18N_DIR)) {
    error(`i18n directory not found: ${path.relative(REPO_ROOT, I18N_DIR)}`);
    return;
  }

  const enPath = path.join(I18N_DIR, 'en.json');
  if (!fs.existsSync(enPath)) {
    error(`Baseline English i18n file not found: ${path.relative(REPO_ROOT, enPath)}`);
    return;
  }

  let enData;
  try {
    enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
  } catch (err) {
    error(`Malformed JSON in ${path.relative(REPO_ROOT, enPath)}: ${err.message}`);
    return;
  }

  const enStrings = flattenStrings(enData);
  const files = fs
    .readdirSync(I18N_DIR)
    .filter((file) => file.endsWith('.json'))
    .sort();

  const missingSummary = [];

  for (const file of files) {
    const filePath = path.join(I18N_DIR, file);
    const relPath = path.relative(REPO_ROOT, filePath);

    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      error(`Malformed JSON in ${relPath}: ${err.message}`);
      continue;
    }

    const localeStrings = flattenStrings(data);
    const hasPlurals = Boolean(data && typeof data === 'object' && data.plurals);

    for (const [key, value] of localeStrings.entries()) {
      if (JINJA_TOKEN_RE.test(value)) {
        error(`${relPath} key "${key}" contains raw Jinja syntax (\`{{\` or \`{%\`)`);
      }

      if (file === 'en.json' || !enStrings.has(key)) {
        continue;
      }

      const expected = extractPlaceholders(enStrings.get(key));
      const actual = extractPlaceholders(value).filter(
        (name) => !(hasPlurals && name === 'contributorsNoun')
      );
      if (expected.join(',') !== actual.join(',')) {
        warn(
          `${relPath} key "${key}" placeholder mismatch: expected [${expected.join(', ')}], got [${actual.join(', ')}]`
        );
      }
    }

    if (file !== 'en.json') {
      let missing = 0;
      for (const key of enStrings.keys()) {
        if (!localeStrings.has(key)) {
          missing += 1;
        }
      }
      if (missing > 0) {
        missingSummary.push(`${file}: ${missing}`);
      }
    }
  }

  console.log(`Checked ${files.length} i18n JSON files (${enStrings.size} baseline keys in en.json).`);
  if (missingSummary.length > 0) {
    console.log(`INFO: Missing keys (partial translations allowed): ${missingSummary.join(', ')}`);
    if (STRICT) {
      warn(`Missing translation keys found under --strict mode (${missingSummary.length} locale(s)).`);
    }
  }
}

function validateContentMarkdown() {
  if (!fs.existsSync(CONTENT_DIR)) {
    error(`Content directory not found: ${path.relative(REPO_ROOT, CONTENT_DIR)}`);
    return;
  }

  const langs = fs
    .readdirSync(CONTENT_DIR)
    .filter((entry) => fs.statSync(path.join(CONTENT_DIR, entry)).isDirectory())
    .sort();

  let checkedFiles = 0;
  let figureMismatches = 0;

  for (const lang of langs) {
    const langDir = path.join(CONTENT_DIR, lang);
    const years = fs
      .readdirSync(langDir)
      .filter((entry) => fs.statSync(path.join(langDir, entry)).isDirectory())
      .sort();

    for (const year of years) {
      const yearDir = path.join(langDir, year);
      const mdFiles = fs
        .readdirSync(yearDir)
        .filter((file) => file.endsWith('.md'))
        .sort();

      for (const file of mdFiles) {
        const mdPath = path.join(yearDir, file);
        const relPath = path.relative(REPO_ROOT, mdPath);
        const text = fs.readFileSync(mdPath, 'utf8');
        checkedFiles += 1;

        if (!hasFrontmatter(text)) {
          error(`${relPath} is missing valid --- frontmatter block`);
          continue;
        }

        if (lang === 'en') {
          continue;
        }

        const enPath = path.join(CONTENT_DIR, 'en', year, file);
        if (!fs.existsSync(enPath)) {
          continue;
        }

        const enText = fs.readFileSync(enPath, 'utf8');
        const enCount = countFigureMarkups(enText);
        const langCount = countFigureMarkups(text);
        if (enCount !== langCount) {
          figureMismatches += 1;
          warn(`${relPath} figure_markup count mismatch: expected ${enCount} (en), got ${langCount}`);
        }
      }
    }
  }

  console.log(
    `Checked ${checkedFiles} content Markdown files across ${langs.length} language(s) (${figureMismatches} figure_markup mismatch warning(s)).`
  );
}

validateI18nJson();
validateContentMarkdown();

console.log(`Summary: ${errorCount} error(s), ${warningCount} warning(s)${STRICT ? ' [strict]' : ''}.`);
if (errorCount > 0 || (STRICT && warningCount > 0)) {
  process.exit(1);
}
