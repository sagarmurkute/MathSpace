import { evaluate, format, parse } from "mathjs";
import type { MathEvaluationResponse } from "@/types/math";

const DEFAULT_PRECISION = 12;

export function evaluateExpression(
  expression: string,
  scope: Record<string, number> = {}
): MathEvaluationResponse {
  const trimmed = expression.trim();
  if (!trimmed) {
    return {
      ok: false,
      expression,
      error: "Please enter a mathematical expression.",
    };
  }

  try {
    const node = parse(trimmed);
    const rawResult = node.evaluate(scope);
    const formatted = format(rawResult, { precision: DEFAULT_PRECISION });
    const numericValue =
      typeof rawResult === "number" && Number.isFinite(rawResult)
        ? rawResult
        : null;

    return {
      ok: true,
      expression: trimmed,
      value: formatted,
      numericValue,
      latex: node.toTex(),
    };
  } catch (err) {
    return {
      ok: false,
      expression: trimmed,
      error:
        err instanceof Error
          ? err.message
          : "Unable to evaluate expression.",
    };
  }
}

export function evaluateNumericAt(
  expression: string,
  variable: string,
  value: number
): number | null {
  try {
    const result = evaluate(expression, { [variable]: value });
    return typeof result === "number" && Number.isFinite(result)
      ? result
      : null;
  } catch {
    return null;
  }
}
