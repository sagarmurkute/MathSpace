import { getModuleBySlug } from "@/config/modules";

export const threeDMathModule = getModuleBySlug("3d-mathematics")!;

export type SurfaceMode = "explicit" | "parametric" | "vector-field";
