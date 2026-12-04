"use server";

import { signIn } from "@/shared/lib/auth";

/**
 * Redireciona para o consentimento do Google. Erros do OAuth caem em
 * `pages.error` (/auth/error) pelo próprio Auth.js.
 */
export const signInWithGoogle = async () => {
  await signIn("google", { redirectTo: "/dashboard/resumes" });
};
