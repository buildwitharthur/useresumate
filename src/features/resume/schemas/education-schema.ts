import { z } from "zod";

export const educationSchema = z.object({
  institution: z.string().trim().min(1, "Informe a instituição"),
  degree: z.string().trim().min(1, "Informe o tipo de curso"),
  course: z.string().trim().min(1, "Informe o curso"),
  status: z.string(),
});
