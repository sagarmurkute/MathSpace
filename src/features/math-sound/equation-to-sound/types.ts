export type WaveformType = "sine" | "triangle" | "square" | "sawtooth";

export type PlaybackState = "idle" | "playing" | "paused";

export type MappingTarget = "frequency" | "pitch-semitones" | "gain";

export interface EquationDomain {
  variable: string;
  min: number;
  max: number;
  steps: number;
}

export interface SoundSynthesisParameters {
  minFrequencyHz: number;
  maxFrequencyHz: number;
  pitchOffsetSemitones: number;
  durationSeconds: number;
  volume: number;
  waveform: WaveformType;
  mappingTarget: MappingTarget;
}

export interface EquationToSoundConfig {
  expression: string;
  domain: EquationDomain;
  synthesis: SoundSynthesisParameters;
}

export interface AudioSamplePoint {
  x: number;
  y: number | null;
  frequencyHz: number | null;
  gain: number;
  timeSeconds: number;
}

export interface EquationToSoundController {
  readonly state: PlaybackState;
  isSupported(): boolean;
  play(config: EquationToSoundConfig): Promise<void>;
  pause(): void;
  stop(): void;
  dispose(): void;
}
