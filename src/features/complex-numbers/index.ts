import { getModuleBySlug } from "@/config/modules";

export const complexNumbersModule = getModuleBySlug("complex-numbers")!;

export interface ComplexCoordinate {
  re: number;
  im: number;
}
