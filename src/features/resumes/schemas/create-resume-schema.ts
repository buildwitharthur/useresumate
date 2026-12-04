import { z } from "zod";

export const createResumeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Dê um nome ao currículo")
    .max(80, "Use no máximo 80 caracteres"),
});

export type CreateResumeValues = z.infer<typeof createResumeSchema>;
