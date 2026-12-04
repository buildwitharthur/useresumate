import "dotenv/config";

import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z
      .string({ error: "DATABASE_URL é obrigatória" })
      .url("DATABASE_URL deve ser uma URL válida"),
    AUTH_SECRET: z
      .string({ error: "AUTH_SECRET é obrigatório" })
      .min(1, "AUTH_SECRET não pode estar vazio")
      .default("substitua-por-um-segredo-aleatorio"),
    AUTH_GOOGLE_ID: z
      .string({ error: "AUTH_GOOGLE_ID é obrigatório" })
      .min(1, "AUTH_GOOGLE_ID não pode estar vazio"),
    AUTH_GOOGLE_SECRET: z
      .string({ error: "AUTH_GOOGLE_SECRET é obrigatório" })
      .min(1, "AUTH_GOOGLE_SECRET não pode estar vazio"),
    RESEND_API_KEY: z
      .string({ error: "RESEND_API_KEY é obrigatória" })
      .min(1, "RESEND_API_KEY não pode estar vazia"),
    AUTH_EMAIL_FROM: z
      .string()
      .email("AUTH_EMAIL_FROM deve ser um endereço de e-mail válido")
      .default("no-reply@mail.useresumate.com"),
    AUTH_TRUST_HOST: z
      .stringbool({
        error: "AUTH_TRUST_HOST deve ser um valor booleano, como true ou false",
      })
      .default(true),
    STRIPE_SECRET_KEY: z
      .string({ error: "STRIPE_SECRET_KEY é obrigatória" })
      .startsWith("sk_", "STRIPE_SECRET_KEY deve começar com sk_"),
    STRIPE_WEBHOOK_SECRET: z
      .string({ error: "STRIPE_WEBHOOK_SECRET é obrigatório" })
      .startsWith("whsec_", "STRIPE_WEBHOOK_SECRET deve começar com whsec_"),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z
      .string()
      .url("NEXT_PUBLIC_SITE_URL deve ser uma URL válida")
      .default("http://localhost:3000"),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_GOOGLE_ID: process.env.AUTH_GOOGLE_ID,
    AUTH_GOOGLE_SECRET: process.env.AUTH_GOOGLE_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    AUTH_EMAIL_FROM: process.env.AUTH_EMAIL_FROM,
    AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  emptyStringAsUndefined: true,
});
