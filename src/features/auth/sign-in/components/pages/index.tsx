import Link from "next/link";

import { AuthHeader } from "@/shared/components/layouts/auth/auth-header";
import { SignInForm } from "../ui/sign-in-form";

const legalLinkClass =
  "rounded-sm text-foreground/80 underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50";

export const SignInPage = () => {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-88">
        <AuthHeader
          title="Resumate"
          description="Seu currículo pronto para passar nos filtros das vagas."
        />

        <div className="mt-7">
          <SignInForm />
        </div>

        <p className="mt-7 text-center text-sm leading-relaxed text-pretty text-muted-foreground">
          Ao continuar, você concorda com os{" "}
          <Link href="/termos" className={legalLinkClass}>
            Termos de uso
          </Link>{" "}
          e a{" "}
          <Link href="/privacidade" className={legalLinkClass}>
            Política de privacidade
          </Link>
          .
        </p>
      </div>
    </main>
  );
};
