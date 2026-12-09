import { getModuleBySlug } from "@/config/modules";
import type { SymbolicOperation } from "@/types/math";

export const algebraSolverModule = getModuleBySlug("algebra-solver")!;

export const ALGEBRA_OPERATIONS: readonly SymbolicOperation[] = [
  "simplify",
  "expand",
  "factor",
  "solve",
] as const;
