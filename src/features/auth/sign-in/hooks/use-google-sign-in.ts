"use client";

import { useTransition } from "react";

import { signInWithGoogle } from "@/features/auth/sign-in/actions/sign-in-with-google";

/** Dispara o login com Google e expõe o estado de redirecionamento. */
export const useGoogleSignIn = () => {
  const [isPending, startTransition] = useTransition();

  const signIn = () => {
    startTransition(() => signInWithGoogle());
  };

  return { isPending, signIn };
};
