import Image from "next/image";
import Link from "next/link";

import { SignInForm } from "../ui/sign-in-form";

const legalLinkClass =
  "rounded-sm text-foreground/80 underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50";

export const SignInPage = () => {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-88">
        <header className="flex flex-col items-center text-center">
          <Link
            href="/"
            aria-label="Resumate, voltar para o início"
            className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Image
              src="/logo-mark.svg"
              alt=""
              width={48}
              height={48}
              priority
              className="size-12 dark:hidden"
            />
            <Image
              src="/logo-mark-dark.svg"
              alt=""
              width={48}
              height={48}
              priority
              className="hidden size-12 dark:block"
            />
          </Link>

          <h1 className="mt-7 font-heading text-2xl font-semibold tracking-tight">
            Resumate
          </h1>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">
            Seu currículo pronto para passar nos filtros das vagas.
          </p>
        </header>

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
