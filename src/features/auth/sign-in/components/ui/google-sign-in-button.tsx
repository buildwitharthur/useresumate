"use client";

import { useTransition } from "react";

import { signInWithGoogle } from "@/features/auth/sign-in/actions/sign-in-with-google";
import { Button } from "@/shared/components/ui/button";
import { GoogleIcon } from "./google-icon";

type GoogleSignInButtonProps = {
  /** Desabilita o botão por fora, ex.: enquanto o link mágico é enviado. */
  disabled?: boolean;
};

export const GoogleSignInButton = ({ disabled }: GoogleSignInButtonProps) => {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(() => signInWithGoogle());
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleClick}
      disabled={isPending || disabled}
      className="h-10 w-full gap-2 font-medium"
    >
      <GoogleIcon className="size-4" />
      {isPending ? "Redirecionando…" : "Entrar com Google"}
    </Button>
  );
};
