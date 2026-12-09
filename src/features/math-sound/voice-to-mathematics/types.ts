export type SpeechRecognitionStatus =
  | "idle"
  | "listening"
  | "processing"
  | "ready-for-review"
  | "unsupported"
  | "error";

export type VoiceMathTargetModule = "algebra-solver" | "graphing-calculator";

export type VoiceMathErrorCode =
  | "speech-api-unsupported"
  | "microphone-permission-denied"
  | "no-speech-detected"
  | "ambiguous-expression"
  | "unsupported-notation";

export interface VoiceMathDraft {
  rawTranscript: string;
  expression: string;
  latex: string;
  confidence: number | null;
  isConfirmed: boolean;
  targetModule: VoiceMathTargetModule;
}

export type VoiceMathParseResult =
  | {
      ok: true;
      draft: VoiceMathDraft;
    }
  | {
      ok: false;
      rawTranscript: string;
      code: VoiceMathErrorCode;
      message: string;
    };

export interface SpeechCaptureAdapter {
  isSupported(): boolean;
  start(locale?: string): void;
  stop(): void;
  abort(): void;
}

export interface VoiceToMathParser {
  parseTranscript(
    transcript: string,
    targetModule: VoiceMathTargetModule
  ): VoiceMathParseResult;
}
