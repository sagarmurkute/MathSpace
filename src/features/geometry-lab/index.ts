import { getModuleBySlug } from "@/config/modules";

export const geometryLabModule = getModuleBySlug("geometry-lab")!;

export type GeometricPrimitiveKind = "point" | "segment" | "line" | "circle" | "polygon";
