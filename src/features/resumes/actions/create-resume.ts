"use server";

import { updateTag } from "next/cache";

import {
  type CreateResumeValues,
  createResumeSchema,
} from "@/features/resumes/schemas/create-resume-schema";
import { RESUMES_CACHE_TAG } from "@/shared/constants/cache-tags";
import { db } from "@/shared/db";
import { resumes } from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";

type CreateResumeResult = { id: string } | { error: string };

/**
 * Cria um currículo vazio para o usuário logado e devolve o id gerado. Não
 * redireciona: quem chama decide para onde navegar. Invalida a lista de
 * currículos para o novo item aparecer na volta ao dashboard.
 */
export const createResume = async (
  values: CreateResumeValues,
): Promise<CreateResumeResult> => {
  const user = await getOrThrowSession();

  const parsed = createResumeSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Nome inválido" };
  }

  const [resume] = await db
    .insert(resumes)
    .values({ userId: user.id, title: parsed.data.title })
    .returning({ id: resumes.id });

  updateTag(RESUMES_CACHE_TAG);

  return { id: resume.id };
};
