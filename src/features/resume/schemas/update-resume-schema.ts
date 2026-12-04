import { z } from "zod";

import { courseSchema } from "./course-schema";
import { educationSchema } from "./education-schema";
import { experienceSchema } from "./experience-schema";

/**
 * Entrada de `updateResume`: o formulário inteiro do editor. Os campos de
 * texto livres não são validados porque o salvamento é automático e roda
 * enquanto a pessoa ainda está digitando. Os itens das listas já passam pela
 * validação do dialog antes de entrar no formulário.
 */
export const updateResumeSchema = z.object({
  id: z.uuid("Id de currículo inválido"),
  info: z.object({
    fullName: z.string(),
    headline: z.string(),
    email: z.string(),
    phone: z.string(),
    address: z.string(),
    linkedin: z.string(),
    portfolio: z.string(),
  }),
  summary: z.string(),
  skills: z.array(z.string()),
  experiences: z.array(experienceSchema),
  education: z.array(educationSchema),
  courses: z.array(courseSchema),
});

export type UpdateResumeValues = z.infer<typeof updateResumeSchema>;
