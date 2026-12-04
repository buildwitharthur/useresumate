/**
 * Tags de cache usadas em `cacheTag` nas leituras e em `updateTag` nas
 * actions que alteram o dado.
 */

/** Lista de currículos do usuário (`getResumes`). */
export const RESUMES_CACHE_TAG = "resumes";

/** Um currículo específico (`getResume`). */
export const RESUME_CACHE_TAG = (resumeId: string) => `resume:${resumeId}`;
