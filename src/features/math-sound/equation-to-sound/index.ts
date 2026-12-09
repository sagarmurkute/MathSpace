import type { EquationToSoundConfig } from "./types";

export const EQUATION_TO_SOUND_ID = "equation-to-sound" as const;

export const DEFAULT_EQUATION_TO_SOUND_CONFIG: EquationToSoundConfig = {
  expression: "sin(x)",
  domain: {
    variable: "x",
    min: 0,
    max: 6.283185307179586,
    steps: 64,
  },
  synthesis: {
    minFrequencyHz: 220,
    maxFrequencyHz: 880,
    pitchOffsetSemitones: 0,
    durationSeconds: 3,
    volume: 0.4,
    waveform: "sine",
    mappingTarget: "frequency",
  },
};

export type * from "./types";
