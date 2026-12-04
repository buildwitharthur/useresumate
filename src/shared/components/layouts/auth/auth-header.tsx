import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type AuthHeaderProps = {
  title: string;
  description: ReactNode;
};

/** Logo centralizado + título das telas de autenticação. */
export const AuthHeader = ({ title, description }: AuthHeaderProps) => (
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
      {title}
    </h1>
    <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
      {description}
    </p>
  </header>
);
