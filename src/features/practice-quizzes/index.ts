import { getModuleBySlug } from "@/config/modules";

export const practiceQuizzesModule = getModuleBySlug("practice-quizzes")!;

export type DifficultyTier = "foundational" | "intermediate" | "advanced";
