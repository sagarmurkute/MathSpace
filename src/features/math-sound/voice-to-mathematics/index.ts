import type { VoiceMathTargetModule } from "./types";

export const VOICE_TO_MATHEMATICS_ID = "voice-to-mathematics" as const;

export const VOICE_MATH_INTEGRATION_TARGETS: readonly VoiceMathTargetModule[] = [
  "algebra-solver",
  "graphing-calculator",
] as const;

export const DEFAULT_SPEECH_LOCALE = "en-US";

export type * from "./types";
