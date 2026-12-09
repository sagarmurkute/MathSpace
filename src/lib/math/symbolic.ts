import nerdamer from "nerdamer";
import type { SymbolicOperation, SymbolicResponse } from "@/types/math";

function formatTeX(entity: unknown, fallback: string): string {
  if (
    entity &&
    typeof entity === "object" &&
    "toTeX" in entity &&
    typeof (entity as { toTeX: unknown }).toTeX === "function"
  ) {
    return (entity as { toTeX: () => string }).toTeX();
  }

  return fallback;
}

function formatText(entity: unknown): string {
  if (
    entity &&
    typeof entity === "object" &&
    "text" in entity &&
    typeof (entity as { text: unknown }).text === "function"
  ) {
    return (entity as { text: () => string }).text();
  }

  return String(entity);
}

export function runSymbolicOperation(
  operation: SymbolicOperation,
  expression: string,
  variable = "x"
): SymbolicResponse {
  const trimmed = expression.trim();
  if (!trimmed) {
    return {
      ok: false,
      operation,
      expression,
      error: "Please enter an expression.",
    };
  }

  try {
    let resultEntity: unknown;

    switch (operation) {
      case "simplify":
        resultEntity = nerdamer.simplify(trimmed);
        break;
      case "expand":
        resultEntity = nerdamer(trimmed).expand();
        break;
      case "factor":
        resultEntity = nerdamer.factor(trimmed);
        break;
      case "diff":
        resultEntity = nerdamer.diff(trimmed, variable);
        break;
      case "integrate":
        resultEntity = nerdamer.integrate(trimmed, variable);
        break;
      case "solve":
        resultEntity = nerdamer.solve(trimmed, variable);
        break;
    }

    const textResult = formatText(resultEntity);

    return {
      ok: true,
      operation,
      expression: trimmed,
      variable,
      result: textResult,
      latex: formatTeX(resultEntity, textResult),
    };
  } catch (err) {
    return {
      ok: false,
      operation,
      expression: trimmed,
      error:
        err instanceof Error
          ? err.message
          : "Unable to perform symbolic operation.",
    };
  }
}
