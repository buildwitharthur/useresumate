"use server";

import { and, eq } from "drizzle-orm";
import { updateTag } from "next/cache";

import {
  type DeleteResumeValues,
  deleteResumeSchema,
} from "@/features/resume/schemas/delete-resume-schema";
import {
  RESUME_CACHE_TAG,
  RESUMES_CACHE_TAG,
} from "@/shared/constants/cache-tags";
import { db } from "@/shared/db";
import { resumes } from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";

type DeleteResumeResult = { success: true } | { error: string };

/**
 * Exclui o currículo do usuário logado. Experiências, formação e cursos saem
 * junto pelo `onDelete: cascade`. Não redireciona: quem chama navega.
 */
export const deleteResume = async (
  values: DeleteResumeValues,
): Promise<DeleteResumeResult> => {
  const user = await getOrThrowSession();

  const parsed = deleteResumeSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }

  const { resumeId } = parsed.data;

  // O filtro por `userId` garante que só o dono exclui o currículo.
  const [resume] = await db
    .delete(resumes)
    .where(and(eq(resumes.id, resumeId), eq(resumes.userId, user.id)))
    .returning({ id: resumes.id });

  if (!resume) return { error: "Currículo não encontrado" };

  updateTag(RESUME_CACHE_TAG(resumeId));
  updateTag(RESUMES_CACHE_TAG);

  return { success: true };
};
