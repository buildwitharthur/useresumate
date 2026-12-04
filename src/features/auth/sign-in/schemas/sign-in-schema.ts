import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail")
    .pipe(z.email("Informe um e-mail válido")),
});

export type SignInValues = z.infer<typeof signInSchema>;
