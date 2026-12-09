import katex from "katex";

export interface RenderLatexOptions {
  displayMode?: boolean;
  throwOnError?: boolean;
}

export function renderLatexToHtml(
  latex: string,
  options: RenderLatexOptions = {}
): string {
  const { displayMode = false, throwOnError = false } = options;

  return katex.renderToString(latex, {
    displayMode,
    throwOnError,
    strict: false,
    output: "htmlAndMathml",
  });
}
