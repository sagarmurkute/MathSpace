"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import {
  evaluateExpression,
  renderLatexToHtml,
  runSymbolicOperation,
} from "@/lib/math";
import { cn } from "@/lib/utils";
import type { SymbolicOperation } from "@/types/math";

type PreviewMode = "evaluate" | Extract<SymbolicOperation, "diff" | "integrate" | "factor">;

const MODE_LABELS: ReadonlyArray<{ id: PreviewMode; label: string }> = [
  { id: "diff", label: "Derivative" },
  { id: "integrate", label: "Integral" },
  { id: "factor", label: "Factor" },
  { id: "evaluate", label: "Evaluate (x = 2)" },
];

const SAMPLE_EXPRESSIONS = ["x^3 - 3*x + 2", "sin(x) * cos(x)", "(x^2 - 9) / (x - 3)"];

export function EnginePreview() {
  const [expression, setExpression] = useState("x^3 - 3*x + 2");
  const [mode, setMode] = useState<PreviewMode>("diff");
  const debouncedExpr = useDebounce(expression, 150);

  const output = useMemo(() => {
    if (mode === "evaluate") {
      const evaluated = evaluateExpression(debouncedExpr, { x: 2 });
      if (!evaluated.ok) {
        return { ok: false as const, error: evaluated.error };
      }

      return {
        ok: true as const,
        inputHtml: renderLatexToHtml(evaluated.latex),
        resultHtml: renderLatexToHtml(evaluated.value),
        plainResult: evaluated.value,
      };
    }

    const symbolic = runSymbolicOperation(mode, debouncedExpr, "x");
    const parsedInput = evaluateExpression(debouncedExpr, { x: 2 });
    const inputLatex = parsedInput.ok ? parsedInput.latex : debouncedExpr;

    if (!symbolic.ok) {
      return { ok: false as const, error: symbolic.error };
    }

    const prefix =
      mode === "diff"
        ? "\\frac{d}{dx}\\left("
        : mode === "integrate"
          ? "\\int\\left("
          : "";
    const suffix =
      mode === "diff"
        ? "\\right)"
        : mode === "integrate"
          ? "\\right)\\,dx"
          : "";

    return {
      ok: true as const,
      inputHtml: renderLatexToHtml(`${prefix}${inputLatex}${suffix}`),
      resultHtml: renderLatexToHtml(symbolic.latex),
      plainResult: symbolic.result,
    };
  }, [debouncedExpr, mode]);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-4">
        <div>
          <p className="text-xs font-medium tracking-wider text-blue-900 uppercase">
            Engine Verification
          </p>
          <p className="mt-0.5 text-sm text-slate-600">
            Math.js, Nerdamer, and KaTeX working in concert
          </p>
        </div>
        <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs text-slate-500">
          x ∈ ℝ
        </span>
      </div>

      <div className="space-y-3">
        <label htmlFor="math-preview-input" className="sr-only">
          Mathematical expression
        </label>
        <Input
          id="math-preview-input"
          value={expression}
          onChange={(event) => setExpression(event.target.value)}
          placeholder="Enter an expression, e.g. x^3 - 3*x + 2"
          className="h-10 border-slate-300 bg-white font-mono text-sm text-slate-900 focus-visible:border-blue-700"
        />

        <div className="flex flex-wrap gap-1.5">
          {MODE_LABELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150",
                mode === item.id
                  ? "bg-blue-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-md border border-slate-200 bg-white p-4">
        {output.ok ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2.5">
              <span className="text-xs font-medium text-slate-400">Input</span>
              <div
                className="overflow-x-auto text-sm text-slate-800"
                dangerouslySetInnerHTML={{ __html: output.inputHtml }}
              />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-slate-400">Result</span>
              <div
                className="overflow-x-auto text-base text-blue-950"
                dangerouslySetInnerHTML={{ __html: output.resultHtml }}
              />
            </div>
            <p className="pt-1 font-mono text-xs text-slate-500">
              {output.plainResult}
            </p>
          </div>
        ) : (
          <p className="text-sm text-slate-500">{output.error}</p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>Try:</span>
        {SAMPLE_EXPRESSIONS.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => setExpression(sample)}
            className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 transition-colors duration-150 hover:border-blue-300 hover:text-blue-900"
          >
            {sample}
          </button>
        ))}
      </div>
    </div>
  );
}
