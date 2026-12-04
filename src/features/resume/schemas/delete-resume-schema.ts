import { z } from "zod";

export const deleteResumeSchema = z.object({
  resumeId: z.uuid("Id de currículo inválido"),
});

export type DeleteResumeValues = z.infer<typeof deleteResumeSchema>;
