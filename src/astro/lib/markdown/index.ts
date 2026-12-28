export {
  renderChapterMarkdown,
  parseFrontmatter,
  type RenderChapterContext,
} from './pipeline.ts';

export {
  convertSimpleMarkdown as renderSimpleMarkdown,
  convertSimpleMarkdown,
  addFootnoteLinks,
  transformHtmlForEbook,
  type EbookTransformOptions,
} from './ebook-transform.ts';

export {
  findMacros,
  parseMacroArgs,
  parseSingleMacro,
  replaceMacros,
  renderFigureMarkup,
  renderFigureLink,
  renderFigureDropdown,
  renderSwatch,
  toFigureMarkupProps,
  toFigureLinkProps,
  type MacroName,
  type MacroRenderContext,
  type ParsedMacroCall,
} from './macros.ts';
