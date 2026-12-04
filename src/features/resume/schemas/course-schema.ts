import { z } from "zod";

export const courseSchema = z.object({
  name: z.string().trim().min(1, "Informe o nome do curso"),
  institution: z.string(),
  year: z
    .string()
    .refine(
      (year) => year === "" || /^\d{4}$/.test(year),
      "Use o formato AAAA",
    ),
});
