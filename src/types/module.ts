export type ModuleCategory =
  | "computation"
  | "visualization"
  | "learning"
  | "workspace";

export type ModuleStatus = "planned" | "scaffolded" | "active";

export type ModuleEngine =
  | "mathjs"
  | "nerdamer"
  | "plotly"
  | "katex"
  | "three"
  | "supabase"
  | "web-audio"
  | "web-speech";

export interface ModuleSubtool {
  id: string;
  title: string;
  summary: string;
  featureDir: string;
  engines: readonly ModuleEngine[];
  capabilities: readonly string[];
  integratesWith?: readonly string[];
}

export interface MathModuleDefinition {
  id: string;
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  category: ModuleCategory;
  status: ModuleStatus;
  summary: string;
  capabilities: readonly string[];
  engines: readonly ModuleEngine[];
  featureDir: string;
  subtools?: readonly ModuleSubtool[];
}
