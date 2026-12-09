import { getModuleBySlug } from "@/config/modules";

export const statisticsProbabilityModule = getModuleBySlug(
  "statistics-probability"
)!;

export type DistributionKind = "normal" | "binomial" | "poisson";
