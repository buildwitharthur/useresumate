"use client";

import { useGoogleSignIn } from "@/features/auth/sign-in/hooks/use-google-sign-in";
import { Button } from "@/shared/components/ui/button";
import { GoogleIcon } from "./google-icon";

type GoogleSignInButtonProps = {
  /** Desabilita o botão por fora, ex.: enquanto o link mágico é enviado. */
  disabled?: boolean;
};

export const GoogleSignInButton = ({ disabled }: GoogleSignInButtonProps) => {
  const { isPending, signIn } = useGoogleSignIn();

  return (
    <Button
      type="button"
      variant="outline"
      onClick={signIn}
      disabled={isPending || disabled}
      className="h-10 w-full gap-2 font-medium"
    >
      <GoogleIcon className="size-4" />
      {isPending ? "Redirecionando…" : "Entrar com Google"}
    </Button>
  );
};
