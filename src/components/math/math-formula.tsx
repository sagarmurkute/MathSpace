import { renderLatexToHtml } from "@/lib/math";
import { cn } from "@/lib/utils";

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathFormula({
  latex,
  displayMode = false,
  className,
}: MathFormulaProps) {
  const html = renderLatexToHtml(latex, { displayMode });

  if (displayMode) {
    return (
      <div
        className={cn("overflow-x-auto py-1 text-slate-900", className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={cn("inline-block align-middle text-slate-900", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
