import { getModuleBySlug } from "@/config/modules";

export const learningCoursesModule = getModuleBySlug("learning-courses")!;

export type CourseLevel = "school" | "undergraduate" | "engineering";
