import { getModuleBySlug } from "@/config/modules";

export const matricesVectorsModule = getModuleBySlug("matrices-vectors")!;

export type MatrixValue = number[][];
export type VectorValue = number[];
