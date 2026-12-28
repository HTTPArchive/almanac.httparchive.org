import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  loadLanguagesRegistry,
  getLanguages,
  getLanguage,
  getDictionary,
  t,
  getYearOverride,
  getLocalizedPartTitle,
  getLocalizedChapterTitle,
  getLocalizedTeamName,
  getLocalizedTeamRole,
  formatPlural,
  formatList,
  sortByLocale,
  formatDate,
} from '../lib/i18n.ts';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const ASTRO_DIR = path.resolve(TEST_DIR, '..');
const CONTENT_PAGES_DIR = path.join(ASTRO_DIR, 'content-pages');
const I18N_DIR = path.join(ASTRO_DIR, 'i18n');

const EXPECTED_LANGS = [
  'de',
  'en',
  'es',
  'fr',
  'hi',
  'it',
  'ja',
  'nl',
  'pl',
  'pt',
  'ru',
  'tr',
  'uk',
  'zh-CN',
  'zh-TW',
];

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results.sort();
}

describe('i18n registry', () => {
  it('loads all 15 live languages with defaultLanguage=en', () => {
    const registry = loadLanguagesRegistry();
    assert.equal(registry.defaultLanguage, 'en');
    const codes = getLanguages().map((l) => l.code).sort();
    assert.deepEqual(codes, EXPECTED_LANGS);
    for (const lang of registry.languages) {
      assert.equal(lang.dir, 'ltr');
      assert.ok(lang.localName.length > 0);
    }
  });

  it('resolves language codes and aliases case-insensitively', () => {
    assert.equal(getLanguage('zh-hant')?.code, 'zh-TW');
    assert.equal(getLanguage('ZH-HK')?.code, 'zh-TW');
    assert.equal(getLanguage('zh')?.code, 'zh-CN');
    assert.equal(getLanguage('zh-hans')?.code, 'zh-CN');
    assert.equal(getLanguage('fr')?.code, 'fr');
    assert.equal(getLanguage('xx-nonexistent'), null);
  });
});

describe('i18n dictionaries', () => {
  it('loads dictionaries for all 15 languages with complete taxonomy', () => {
    for (const lang of EXPECTED_LANGS) {
      const dict = getDictionary(lang);
      assert.ok(Object.keys(dict.strings).length >= 150, `${lang} strings count too low`);
      assert.equal(Object.keys(dict.localizedPartTitles).length, 4, `${lang} parts`);
      assert.equal(Object.keys(dict.localizedChapterTitles).length, 29, `${lang} chapters`);
      assert.equal(Object.keys(dict.localizedTeamNames).length, 10, `${lang} team names`);
      assert.equal(Object.keys(dict.localizedTeamRole).length, 10, `${lang} team roles`);
      assert.ok(Object.keys(dict.years).length >= 1, `${lang} years`);
    }
  });

  it('contains zero raw Jinja tags in any JSON dictionary', () => {
    for (const lang of EXPECTED_LANGS) {
      const raw = fs.readFileSync(path.join(I18N_DIR, `${lang}.json`), 'utf8');
      assert.equal(/\{%|\{\{/.test(raw), false, `${lang}.json contains raw Jinja tokens`);
    }
  });

  it('falls back to English for missing keys and interpolates {var} and {{ var }}', () => {
    // `ebook_page_title` exists in en, not in de/it/fr/pl
    assert.equal(
      t('de', 'ebook_page_title', { year: '2025' }),
      'The 2025 Web Almanac by HTTP Archive'
    );
    assert.equal(
      t('en', 'chapter_title', { title: 'CSS', year: '2025' }),
      'CSS | 2025 | The Web Almanac by HTTP Archive'
    );
    assert.equal(
      t('en', 'contributors_title_page', { year: '2025' }),
      '2025 Contributors | The Web Almanac by HTTP Archive'
    );
    // Double-brace interpolation support
    const dict = getDictionary('en');
    dict.strings.__test_double__ = 'Hello {{ name }}!';
    assert.equal(t('en', '__test_double__', { name: 'World' }), 'Hello World!');
    delete dict.strings.__test_double__;
  });

  it('supports per-year overrides with English fallback', () => {
    assert.equal(getYearOverride('en', '2025', 'methodology_stat_1'), '16.2M');
    assert.equal(getYearOverride('en', '2025', 'almanacMonthDigit'), '07');
    // pl only has 2025; 2019 should fall back to en
    assert.equal(
      getYearOverride('pl', '2019', 'methodology_stat_1'),
      getYearOverride('en', '2019', 'methodology_stat_1')
    );
  });

  it('handles 2019/2020 HTTP/2 chapter title override', () => {
    assert.equal(getLocalizedChapterTitle('en', 'http', '2019'), 'HTTP/2');
    assert.equal(getLocalizedChapterTitle('en', 'http', '2020'), 'HTTP/2');
    assert.equal(getLocalizedChapterTitle('fr', 'http', '2019'), 'HTTP/2');
    assert.equal(getLocalizedChapterTitle('en', 'http', '2025'), 'HTTP');
    assert.ok(getLocalizedPartTitle('de', 'I. Page Content').length > 0);
    assert.ok(getLocalizedTeamName('ru', 'authors').length > 0);
    assert.ok(getLocalizedTeamRole('ja', 'editors').length > 0);
  });
});

describe('Intl helpers', () => {
  it('formats plurals with Intl.PluralRules for en, ru, pl, uk', () => {
    assert.equal(formatPlural('en', 1, { one: 'author', other: 'authors' }), 'author');
    assert.equal(formatPlural('en', 2, { one: 'author', other: 'authors' }), 'authors');

    const ruForms = { one: 'участник', few: 'участника', many: 'участников', other: 'участников' };
    assert.equal(formatPlural('ru', 1, ruForms), 'участник');
    assert.equal(formatPlural('ru', 2, ruForms), 'участника');
    assert.equal(formatPlural('ru', 5, ruForms), 'участников');
    assert.equal(formatPlural('ru', 21, ruForms), 'участник');
    assert.equal(formatPlural('ru', 24, ruForms), 'участника');

    const plForms = { one: 'autor', few: 'autorzy', many: 'autorów', other: 'autorów' };
    assert.equal(formatPlural('pl', 1, plForms), 'autor');
    assert.equal(formatPlural('pl', 3, plForms), 'autorzy');
    assert.equal(formatPlural('pl', 5, plForms), 'autorów');

    const ukForms = { one: 'учасник', few: 'учасники', many: 'учасників', other: 'учасників' };
    assert.equal(formatPlural('uk', 1, ukForms), 'учасник');
    assert.equal(formatPlural('uk', 4, ukForms), 'учасники');
    assert.equal(formatPlural('uk', 11, ukForms), 'учасників');
  });

  it('formats lists with Intl.ListFormat', () => {
    assert.equal(formatList('en', ['Alice', 'Bob', 'Charlie']), 'Alice, Bob, and Charlie');
    assert.equal(formatList('fr', ['Alice', 'Bob']), 'Alice et Bob');
  });

  it('sorts strings using locale collation via Intl.Collator', () => {
    const sorted = sortByLocale('fr', ['Zoe', 'Émile', 'alice', 'André']);
    assert.deepEqual(sorted, ['alice', 'André', 'Émile', 'Zoe']);
  });

  it('formats ISO dates pinned to UTC', () => {
    assert.equal(formatDate('en', '2025-07-01T00:00:00Z'), 'July 1, 2025');
    assert.equal(formatDate('en', '2025-01-01T00:00:00Z'), 'January 1, 2025');
  });
});

describe('migrated content-pages Markdown', () => {
  it('has all 26 methodology.md and 8 accessibility-statement.md files with zero raw Jinja', () => {
    const files = walkFiles(CONTENT_PAGES_DIR);
    const methodologyFiles = files.filter((f) => f.endsWith(`${path.sep}methodology.md`));
    const accessibilityFiles = files.filter((f) =>
      f.endsWith(`${path.sep}accessibility-statement.md`)
    );

    assert.equal(methodologyFiles.length, 26);
    assert.equal(accessibilityFiles.length, 8);

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(content.startsWith('---\n'), `${file} missing YAML frontmatter`);
      assert.equal(
        /\{%|\{\{/.test(content),
        false,
        `${file} still contains raw Jinja tokens`
      );
    }
  });
});
