import { getModuleBySlug } from "@/config/modules";

export const personalWorkspaceModule = getModuleBySlug("personal-workspace")!;

export interface WorkspaceSummary {
  savedCount: number;
  lastUpdatedAt: string | null;
}
