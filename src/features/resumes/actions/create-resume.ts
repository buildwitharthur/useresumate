"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const createResumeSchema = z.object({
  title: z.string().trim().min(1).max(80),
});

export const createResume = async (formData: FormData) => {
  const parsed = createResumeSchema.safeParse({
    title: formData.get("title"),
  });

  if (!parsed.success) return;

  // TODO: salvar `parsed.data.title` no banco para o usuário da sessão e usar o id gerado.
  const id = crypto.randomUUID();

  redirect(`/dashboard/resumes/${id}`);
};
