import { getModuleBySlug } from "@/config/modules";

export const graphingCalculatorModule = getModuleBySlug("graphing-calculator")!;

export interface GraphExpression {
  id: string;
  expression: string;
  color: string;
  visible: boolean;
}

export interface GraphViewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export const DEFAULT_GRAPH_VIEWPORT: GraphViewport = {
  xMin: -10,
  xMax: 10,
  yMin: -6,
  yMax: 6,
};
