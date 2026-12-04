import { z } from "zod";

/**
 * Entrada de `getResume`. O id vem da URL: um valor que não é UUID faria o
 * Postgres lançar erro em vez de simplesmente não encontrar o currículo.
 */
export const getResumeSchema = z.object({
  resumeId: z.uuid("Id de currículo inválido"),
});

export type GetResumeInput = z.infer<typeof getResumeSchema>;
