import { getModuleBySlug } from "@/config/modules";

export const mathSoundModule = getModuleBySlug("math-sound")!;

export * from "./equation-to-sound";
export * from "./voice-to-mathematics";
