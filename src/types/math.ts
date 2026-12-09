export interface EvaluationResult {
  ok: true;
  expression: string;
  value: string;
  numericValue: number | null;
  latex: string;
}

export interface EvaluationError {
  ok: false;
  expression: string;
  error: string;
}

export type MathEvaluationResponse = EvaluationResult | EvaluationError;

export type SymbolicOperation =
  | "simplify"
  | "expand"
  | "factor"
  | "solve"
  | "diff"
  | "integrate";

export interface SymbolicResult {
  ok: true;
  operation: SymbolicOperation;
  expression: string;
  variable: string;
  result: string;
  latex: string;
}

export interface SymbolicError {
  ok: false;
  operation: SymbolicOperation;
  expression: string;
  error: string;
}

export type SymbolicResponse = SymbolicResult | SymbolicError;
