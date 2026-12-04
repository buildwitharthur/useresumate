"use server";

import { and, eq } from "drizzle-orm";
import { updateTag } from "next/cache";

import {
  type UpdateResumeValues,
  updateResumeSchema,
} from "@/features/resume/schemas/update-resume-schema";
import {
  RESUME_CACHE_TAG,
  RESUMES_CACHE_TAG,
} from "@/shared/constants/cache-tags";
import { db } from "@/shared/db";
import {
  resumeCourses,
  resumeEducations,
  resumeExperiences,
  resumes,
} from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";

type UpdateResumeResult = { success: true } | { error: string };

/**
 * Salva o formulário do editor. As listas (experiências, formação e cursos)
 * são regravadas por inteiro, com `position` igual ao índice no formulário.
 * Tudo roda numa transação: ou salva tudo, ou nada.
 */
export const updateResume = async (
  values: UpdateResumeValues,
): Promise<UpdateResumeResult> => {
  const user = await getOrThrowSession();

  const parsed = updateResumeSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }

  const { id, info, summary, skills, experiences, education, courses } =
    parsed.data;

  const updated = await db.transaction(async (tx) => {
    // O filtro por `userId` garante que só o dono altera o currículo.
    const [resume] = await tx
      .update(resumes)
      .set({ ...info, summary, skills })
      .where(and(eq(resumes.id, id), eq(resumes.userId, user.id)))
      .returning({ id: resumes.id });

    if (!resume) return false;

    await tx
      .delete(resumeExperiences)
      .where(eq(resumeExperiences.resumeId, id));
    await tx.delete(resumeEducations).where(eq(resumeEducations.resumeId, id));
    await tx.delete(resumeCourses).where(eq(resumeCourses.resumeId, id));

    if (experiences.length) {
      await tx.insert(resumeExperiences).values(
        experiences.map((experience, position) => ({
          ...experience,
          resumeId: id,
          position,
        })),
      );
    }

    if (education.length) {
      await tx.insert(resumeEducations).values(
        education.map((item, position) => ({
          ...item,
          resumeId: id,
          position,
        })),
      );
    }

    if (courses.length) {
      await tx.insert(resumeCourses).values(
        courses.map((course, position) => ({
          ...course,
          resumeId: id,
          position,
        })),
      );
    }

    return true;
  });

  if (!updated) return { error: "Currículo não encontrado" };

  updateTag(RESUME_CACHE_TAG(id));
  updateTag(RESUMES_CACHE_TAG);

  return { success: true };
};
