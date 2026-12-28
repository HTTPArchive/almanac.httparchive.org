import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  renderChapterMarkdown,
  renderSimpleMarkdown,
  addFootnoteLinks,
  parseFrontmatter,
  findMacros,
  renderSwatch,
  transformHtmlForEbook,
} from '../lib/markdown/index.ts';

import {
  chapterFrontmatterSchema,
  contributorRecordSchema,
  fileDateInfoSchema,
  figureLinkPropsSchema,
  figureMarkupPropsSchema,
  yearConfigSchema,
} from '../lib/schemas.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SRC_DIR = path.resolve(__dirname, '..', '..');
const CONTENT_DIR = path.join(SRC_DIR, 'content');

function walkMarkdownFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(full, out);
    } else if (entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

describe('Zod schemas', () => {
  it('validates frontmatter, contributor, file date, and figure prop schemas', () => {
    const fm = chapterFrontmatterSchema.parse({
      title: 'JavaScript',
      description: 'State of JS',
      chapter_number: '12',
      chapter: 'javascript',
      authors: '[alice, bob]',
      reviewers: '[]',
      unedited: 'true',
      alice_bio: 'Alice is a **developer**.',
    });
    assert.equal(fm.chapter_number, 12);
    assert.deepEqual(fm.authors, ['alice', 'bob']);
    assert.deepEqual(fm.reviewers, []);
    assert.equal(fm.unedited, true);
    assert.equal(fm.alice_bio, 'Alice is a **developer**.');

    const contrib = contributorRecordSchema.parse({
      name: 'Alice',
      github: 'alice',
      teams: { '2025': ['authors'] },
    });
    assert.equal(contrib.name, 'Alice');

    const dateInfo = fileDateInfoSchema.parse({
      date_published: '2025-11-01',
      date_modified: '2025-11-02',
    });
    assert.equal(dateInfo.date_published, '2025-11-01');

    const fig = figureMarkupPropsSchema.parse({
      id: 1,
      image: 'chart.png',
      width: 600,
      height: '371',
      ebook: false,
    });
    assert.equal(fig.id, 1);

    const figLink = figureLinkPropsSchema.parse({
      id: 2,
      caption: 'Sample caption',
      sheets_gid: '12345',
    });
    assert.equal(figLink.id, 2);

    const yearCfg = yearConfigSchema.parse({
      year: '2025',
      settings: [{ is_live: true, supported_languages: ['en'], ebook_languages: ['en'] }],
      outline: [
        {
          part: 'I. Page Content',
          part_number: '1',
          chapters: [{ part: 'I', chapter_number: '1', title: 'Fonts', slug: 'fonts' }],
        },
      ],
      teams: { authors: { name: 'Authors' } },
      contributors: {
        alice: { id: 'alice', name: 'Alice', teams: ['authors'], avatar_url: '/a.png' },
      },
    });
    assert.equal(yearCfg.year, '2025');
  });
});

describe('Macro parser', () => {
  it('parses multi-line kwargs, mixed quotes, escaped quotes, numbers, booleans, and trailing commas', () => {
    const input = `
{{ figure_markup(
  image="my-chart.png",
  gif='anim.gif',
  caption="She said \\"hello\\" with 'quotes'",
  description='It\\'s a multi-line\\ndescription with (parens) and commas, really.',
  sheets_gid="123456",
  sql_file="01_stats.sql",
  width=800,
  height=400,
  ebook=false,
) }}
`;
    const calls = findMacros(input);
    assert.equal(calls.length, 1);
    const call = calls[0];
    assert.equal(call.name, 'figure_markup');
    assert.equal(call.kwargs.image, 'my-chart.png');
    assert.equal(call.kwargs.gif, 'anim.gif');
    assert.equal(call.kwargs.caption, `She said "hello" with 'quotes'`);
    assert.equal(call.kwargs.width, 800);
    assert.equal(call.kwargs.height, 400);
    assert.equal(call.kwargs.ebook, false);
    assert.equal(call.kwargs.sql_file, '01_stats.sql');
  });

  it('renders swatch SVG matching base.html', () => {
    const svg = renderSwatch('#ff5500');
    assert.match(svg, /<svg width="10" height="15"/);
    assert.match(svg, /<title>#ff5500<\/title>/);
    assert.match(svg, /fill="#ff5500"/);
  });
});

describe('Pipeline rendering', () => {
  const sampleChapter = `---
title: Test Chapter
description: Testing "quotes" in metadata
chapter_number: 5
chapter: test-chapter
authors: [alice]
alice_bio: Alice writes [Markdown](https://example.com) and \`code\`.
results: https://docs.google.com/spreadsheets/d/abc
---

## Introduction {#intro}

Here is a "quoted" phrase with an apostrophe's test and a literal -- double dash.

Inline swatch: {{ swatch("#123456") }} and inline code \`"straight" -- 'quotes'\`.

### First Figure

{{ figure_markup(
  image="fig1.png",
  caption="Distribution of **fonts**.",
  description="Detailed description here.",
  sheets_gid="999",
  sql_file="fonts.sql",
) }}

### A Table Figure

<figure>
  <table>
    <thead>
      <tr><th>**Metric**</th><th>Value</th></tr>
    </thead>
    <tbody>
      <tr><td>\`font-display\`</td><td>42%</td></tr>
    </tbody>
  </table>
  <figcaption>{{ figure_link(caption="Table with *italic* caption.", sheets_gid="888", sql_file="table.sql") }}</figcaption>
</figure>

### Second Markup Figure

{{ figure_markup(
  image="https://example.com/ext.png",
  gif="anim.gif",
  caption="External <em>image</em> with gif.",
  description="Alt falls back to caption.",
  width=700,
  height=420,
) }}

<p class="note">Note with **bold** text.</p>

<aside class="note">Aside with *italic* text.</aside>

<blockquote>Blockquote with \`inline code\`.</blockquote>

\`\`\`js
const greet = (name) => "Hello, " + name;
\`\`\`
`;

  it('renders web mode with sequential IDs, dropdowns, inner Markdown, TOC, smartypants safety, and Shiki', async () => {
    const result = await renderChapterMarkdown(sampleChapter, {
      year: '2025',
      chapter: 'test-chapter',
      mode: 'web',
    });

    assert.equal(result.figureCount, 3);
    assert.equal(result.metadata.chapter_number, 5);
    assert.match(String(result.metadata.alice_bio), /<a href="https:\/\/example\.com">Markdown<\/a>/);
    assert.match(String(result.metadata.alice_bio), /<code>code<\/code>/);

    // Sequential figure IDs across figure_markup (1), table (2), figure_markup (3)
    assert.match(result.html, /<figure id="fig-1">/);
    assert.match(result.html, /<figure id="fig-2">/);
    assert.match(result.html, /<figure id="fig-3">/);

    // Relative asset paths prefixed; external preserved
    assert.match(result.html, /src="\/static\/images\/2025\/test-chapter\/fig1\.png"/);
    assert.match(result.html, /srcset="\/static\/images\/2025\/test-chapter\/anim\.gif"/);
    assert.match(result.html, /src="https:\/\/example\.com\/ext\.png"/);

    // alt defaults to stripped caption (with inline Markdown converted first)
    assert.match(result.html, /alt="Distribution of fonts\."/);
    assert.match(result.html, /alt="External image with gif\."/);

    // Responsive table wrap + build-time keyboard-scrollable region + injected popover figure_dropdown
    assert.match(result.html, /<div class="table-wrap">/);
    assert.match(
      result.html,
      /<div class="table-wrap-container" tabindex="0" role="region" aria-labelledby="fig-2-caption">/
    );
    assert.match(result.html, /<figcaption id="fig-2-caption">/);
    assert.match(result.html, /popover="auto"/);
    assert.match(result.html, /popovertarget="fig-1-dropdown-popover"/);
    assert.match(result.html, /popovertarget="fig-2-dropdown-popover"/);
    assert.ok(!result.html.includes('role="menu"'), 'Plain popover button groups must not use role="menu"');
    assert.ok(!result.html.includes('aria-haspopup'), 'Plain popover button groups must not use aria-haspopup');
    assert.match(result.html, /<details class="fig-description-details">/);
    assert.match(result.html, /<summary class="fig-description-button">/);
    assert.ok(!result.html.includes('novisibility-until-js'), 'Figure descriptions must use native <details>');
    assert.match(result.html, /href="https:\/\/docs\.google\.com\/spreadsheets\/d\/abc#gid=888"/);
    assert.match(result.html, /href="https:\/\/github\.com\/HTTPArchive\/almanac\.httparchive\.org\/tree\/main\/sql\/2025\/test-chapter\/table\.sql"/);

    // Lazy loading in web mode
    assert.match(result.html, /loading="lazy"/);

    // Swatch rendered
    assert.match(result.html, /<title>#123456<\/title>/);

    // Inner Markdown converted
    assert.match(result.html, /<strong>Metric<\/strong>/);
    assert.match(result.html, /<code>font-display<\/code>/);
    assert.match(result.html, /<em>italic<\/em> caption/);
    assert.match(result.html, /<strong>bold<\/strong> text/);
    assert.match(result.html, /<em>italic<\/em> text/);
    assert.match(result.html, /<code>inline code<\/code>/);

    // Smartypants qBe style: curly Unicode quotes on text (no double-escaped entities), NO -- to em-dash, untouched inside <code>
    assert.ok(result.html.includes('“quoted”'), 'Should render Unicode curly double quotes');
    assert.ok(result.html.includes('apostrophe’s'), 'Should render Unicode curly apostrophe');
    assert.ok(!result.html.includes('&#x26;#'), 'Should not double-escape HTML entities');
    assert.ok(result.html.includes(' -- '), 'Should preserve literal -- (qBe mode)');
    assert.ok(!result.html.includes('&#8212;'), 'Should not convert -- to em-dash');
    assert.ok(result.html.includes('<code>&quot;straight&quot; -- &#39;quotes&#39;</code>') || result.html.includes('<code>"straight" -- \'quotes\'</code>'));

    // Header anchor links & nested TOC
    assert.match(result.html, /<h2 id="intro"><a href="#intro" class="anchor-link">Introduction<\/a><\/h2>/);
    assert.equal(result.toc.length, 1);
    assert.equal(result.toc[0].id, 'intro');
    assert.equal(result.toc[0].children?.length, 3);

    // Shiki highlighting uses CSS classes with zero inline styles
    assert.match(result.html, /class="shiki/);
    assert.match(result.html, /shiki-bg-fff/);
    assert.match(result.html, /shiki-c-/);
    const shikiBlocks = result.html.match(/<pre class="shiki[\s\S]*?<\/pre>/g) ?? [];
    assert.ok(shikiBlocks.length > 0, 'Expected at least one highlighted Shiki block');
    for (const block of shikiBlocks) {
      assert.ok(!/\bstyle="/.test(block), `Unexpected inline style in Shiki block: ${block}`);
    }
    assert.ok(!result.html.includes('{{ figure_markup'));
    assert.ok(!result.html.includes('{{ figure_link'));
    assert.ok(!result.html.includes('{{ swatch'));
  });

  it('interpolates {figureId}, {figure_id}, and {id} in figure labels', async () => {
    const md = `---
title: Labels Test
chapter_number: 7
chapter: labels-test
authors: [alice]
discuss: 2040
---

{{ figure_markup(
  image="chart.png",
  caption="Test caption.",
  description="Test description.",
) }}
`;
    const templates = {
      figure_text: 'Figure {figureId}.',
      show_description: 'Show description of Figure {figureId}',
      hide_description: 'Hide description of Figure {figureId}',
    };
    const result = await renderChapterMarkdown(md, {
      year: '2025',
      chapter: 'labels-test',
      mode: 'web',
      t: (key) => templates[key] ?? '',
    });

    assert.equal(result.metadata.discuss, '2040');
    assert.deepEqual(result.metadata.authors, ['alice']);
    assert.ok(result.html.includes('Figure 7.1.'));
    assert.ok(result.html.includes('<span class="fig-description-show">Show description of Figure 7.1</span>'));
    assert.ok(result.html.includes('<span class="fig-description-hide">Hide description of Figure 7.1</span>'));
    assert.ok(result.html.includes('<details class="fig-description-details">'));
    assert.ok(!result.html.includes('{figureId}'));
  });

  it('preserves authors when YAML has numeric discuss field (e.g. 2020/fonts)', async () => {
    const fontsPath = path.join(CONTENT_DIR, 'en', '2020', 'fonts.md');
    const md = fs.readFileSync(fontsPath, 'utf8');
    const result = await renderChapterMarkdown(md, {
      year: '2020',
      chapter: 'fonts',
      lang: 'en',
      mode: 'web',
    });

    assert.deepEqual(result.metadata.authors, ['raphlinus', 'jpamental']);
    assert.equal(result.metadata.discuss, '2040');
  });

  it('decodes quotes in author bios, renders inline markdown in figure descriptions, and deduplicates heading IDs', async () => {
    const md = `---
title: HTML Lint Regressions
chapter_number: 3
chapter: lint-regressions
authors: [alice]
alice_bio: See <a hreflang="en" href="https://example.com">Link</a> and [Doc](https://example.org).
---

## Mobile

{{ figure_markup(
  image="chart.png",
  caption="Elements chart.",
  description="Chart of \`<img>\` and \`<button type=button>\` usage.",
) }}

## Mobile

Text here.

## Mobile

More text.
`;
    const result = await renderChapterMarkdown(md, {
      year: '2025',
      chapter: 'lint-regressions',
      mode: 'web',
    });

    const bio = String(result.metadata.alice_bio);
    assert.match(bio, /<a hreflang="en" href="https:\/\/example\.com">Link<\/a>/);
    assert.ok(!bio.includes('&#x3C;a'), 'Bio should not escape HTML anchor tags');
    assert.ok(!bio.includes('&lt;a'), 'Bio should not escape HTML anchor tags');

    assert.match(result.html, /<code>(?:&lt;|&#x3C;)img(?:&gt;|>)<\/code>/);
    assert.match(result.html, /<code>(?:&lt;|&#x3C;)button type=button(?:&gt;|>)<\/code>/);
    assert.ok(!result.html.includes('`<img>`'), 'Description backticks should be converted to <code>');

    assert.match(result.html, /<h2 id="mobile"><a href="#mobile" class="anchor-link">Mobile<\/a><\/h2>/);
    assert.match(result.html, /<h2 id="mobile-1"><a href="#mobile-1" class="anchor-link">Mobile<\/a><\/h2>/);
    assert.match(result.html, /<h2 id="mobile-2"><a href="#mobile-2" class="anchor-link">Mobile<\/a><\/h2>/);

    // TOC heading escaping, backtick-wrapped raw HTML tags in <th>, and ebook heading ID collisions
    const tocAndTableMd = `---
title: TOC & Table Escaping
chapter_number: 4
chapter: cms
authors: [alice]
---

## The \`<label>\` element

<table><thead><tr><th>Data URI single pixel \`<img>\`s</th></tr></thead></table>
`;
    const tocRes = await renderChapterMarkdown(tocAndTableMd, {
      year: '2025',
      chapter: 'cms',
      mode: 'web',
    });
    assert.equal(tocRes.toc[0]?.title, '<h2>The <code>&lt;label&gt;</code> element</h2>');
    assert.match(tocRes.html, /<th>Data URI single pixel <code>(?:&lt;|&#x3C;)img(?:&gt;|>)<\/code>s<\/th>/);
    assert.ok(!/<th>[^<]*<img\b/.test(tocRes.html), '<th> should not contain a raw <img> element');

    const ebookOut = transformHtmlForEbook(
      '<h2 id="cms-adoption">CMS adoption</h2><h3 id="adoption">Adoption</h3>',
      { chapter: 'cms', chapterNumber: 4, lang: 'en' }
    );
    assert.match(ebookOut, /<h2 id="cms-cms-adoption">CMS adoption<\/h2>/);
    assert.match(ebookOut, /<h3 id="cms-adoption">Adoption<\/h3>/);
  });

  it('renders ebook mode with prefixed IDs, unwrapped tables, no lazy loading, and footnote links', async () => {
    const result = await renderChapterMarkdown(sampleChapter, {
      year: '2025',
      chapter: 'test-chapter',
      lang: 'ja',
      mode: 'ebook',
    });

    assert.equal(result.figureCount, 3);
    assert.match(result.html, /id="fig-5-1"/);
    assert.match(result.html, /id="fig-5-2"/);
    assert.match(result.html, /id="fig-5-3"/);
    assert.match(result.html, /<h2 id="test-chapter-intro">/);
    assert.ok(!result.html.includes('loading="lazy"'), 'Ebook must omit loading="lazy"');
    assert.ok(!result.html.includes('class="table-wrap"'), 'Ebook must unwrap table');
    assert.match(result.html, /<p class="table-caption">/);
    assert.match(result.html, /href="https:\/\/almanac\.httparchive\.org\/static\/images\/2025\/test-chapter\/fig1\.png"/);
    assert.ok(!result.html.includes('class="figure-dropdown'));
  });

  it('rewrites internal, cross-chapter, cross-year, and external links in ebook transform', () => {
    const raw = [
      '<h2 id="intro"><a href="#intro">Intro</a></h2>',
      '<p><a href="./other#fig-1">Other fig</a></p>',
      '<p><a href="./css">CSS chapter</a></p>',
      '<p><a href="../2019/http">2019 HTTP</a></p>',
      '<p><a href="https://example.com/page">Example</a></p>',
      '<p><a href="https://example.com/raw">https://example.com/raw</a></p>',
      '<img src="/static/images/a.png" loading="lazy">',
      '<a href="/static/images/a.png">img</a>',
    ].join('\n');

    const out = transformHtmlForEbook(raw, {
      chapter: 'js',
      chapterNumber: 1,
      lang: 'en',
    });

    assert.match(out, /<h2 id="js-intro"><a href="#js-intro">Intro<\/a><\/h2>/);
    assert.match(out, /href="#other-fig-1"/);
    assert.match(out, /href="#css"/);
    assert.match(out, /href="https:\/\/almanac\.httparchive\.org\/en\/2019\/http"/);
    assert.match(out, /<a href="https:\/\/example\.com\/page">Example<\/a><span class="fn">https:\/\/example\.com\/page<\/span>/);
    assert.ok(!out.includes('<span class="fn">https://example.com/raw</span>'));
    assert.match(out, /href="https:\/\/almanac\.httparchive\.org\/static\/images\/a\.png"/);
    assert.ok(!out.includes('loading="lazy"'));

    const fnOnly = addFootnoteLinks('<a href="https://web.dev">web.dev</a> <a href="https://x.com/foo">@foo</a>');
    assert.match(fnOnly, /<span class="fn">https:\/\/web\.dev<\/span>/);
    assert.ok(!fnOnly.includes('<span class="fn">https://x.com/foo</span>'));

    assert.equal(renderSimpleMarkdown('Hello **world** & friends'), 'Hello <strong>world</strong> & friends');
    assert.equal(
      renderSimpleMarkdown('Blog at <a hreflang="en" href="https://houssein.me/">https://houssein.me/</a> and <a hreflang="en" href="https://www.tunetheweb.com">www.tunetheweb.com</a>.'),
      'Blog at <a hreflang="en" href="https://houssein.me/">https://houssein.me/</a> and <a hreflang="en" href="https://www.tunetheweb.com">www.tunetheweb.com</a>.'
    );
    assert.ok(parseFrontmatter('---\ntitle: Hi\n---\nBody').rawMetadata.title === 'Hi');
  });
});

describe('Full corpus smoke test (all 346 chapter Markdown files)', () => {
  it('parses every .md file under src/content/ with zero crashes and zero leftover macro tokens', async () => {
    const files = walkMarkdownFiles(CONTENT_DIR);
    assert.ok(files.length >= 346, `Expected at least 346 markdown files, found ${files.length}`);

    const failures = [];
    const leftoverTokens = [];

    for (const filePath of files) {
      const rel = path.relative(CONTENT_DIR, filePath);
      const parts = rel.split(path.sep);
      const lang = parts[0] ?? 'en';
      const year = parts[1] ?? '2025';
      const chapter = (parts[2] ?? 'chapter').replace(/\.md$/, '');

      try {
        const md = fs.readFileSync(filePath, 'utf8');
        const res = await renderChapterMarkdown(md, { year, chapter, lang, mode: 'web' });
        if (/\{\{\s*(figure_markup|figure_link|swatch)\b/.test(res.html)) {
          leftoverTokens.push(rel);
        }
      } catch (err) {
        failures.push({ rel, error: err instanceof Error ? err.message : String(err) });
      }
    }

    assert.equal(
      failures.length,
      0,
      `Failed to parse ${failures.length} files:\n${failures.slice(0, 10).map((f) => `${f.rel}: ${f.error}`).join('\n')}`
    );
    assert.equal(
      leftoverTokens.length,
      0,
      `Leftover macro tokens in ${leftoverTokens.length} files:\n${leftoverTokens.slice(0, 10).join('\n')}`
    );
  });
});
