"use server";

import { AuthError } from "next-auth";

import {
  type SignInValues,
  signInSchema,
} from "@/features/auth/sign-in/schemas/sign-in-schema";
import { signIn } from "@/shared/lib/auth";

type SignInWithMagicLinkResult = { error: string } | undefined;

/**
 * Envia o link mágico via Resend. Em caso de sucesso o Auth.js redireciona
 * para `pages.verifyRequest` (/auth/verify), então a função não retorna.
 */
export const signInWithMagicLink = async (
  values: SignInValues,
): Promise<SignInWithMagicLinkResult> => {
  const parsed = signInSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Informe um e-mail válido" };
  }

  try {
    await signIn("resend", {
      email: parsed.data.email,
      redirectTo: "/dashboard/resumes",
    });
  } catch (error) {
    // O redirect do Next também é lançado como erro: só tratamos os do Auth.js.
    if (error instanceof AuthError) {
      return {
        error: "Não foi possível enviar o link. Tente novamente em instantes.",
      };
    }
    throw error;
  }
};
