import { getModuleBySlug } from "@/config/modules";
import type { SymbolicOperation } from "@/types/math";

export const calculusLabModule = getModuleBySlug("calculus-lab")!;

export const CALCULUS_OPERATIONS: readonly SymbolicOperation[] = [
  "diff",
  "integrate",
  "simplify",
] as const;
