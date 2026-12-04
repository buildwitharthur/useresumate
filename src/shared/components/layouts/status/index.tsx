import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/cn";

type StatusPageProps = {
  /** Código curto exibido acima do título. Ex.: "Erro 404". */
  code: string;
  title: string;
  description: string;
};

/** Base estática das páginas de erro: logo, mensagem e link para o início. */
export const StatusPage = ({ code, title, description }: StatusPageProps) => (
  <main className="flex min-h-dvh flex-1 items-center justify-center px-5 py-12">
    <div className="flex w-full max-w-sm flex-col items-center text-center">
      <Image
        src="/logo-mark.svg"
        alt="Resumate"
        width={48}
        height={48}
        priority
        className="size-12 dark:hidden"
      />
      <Image
        src="/logo-mark-dark.svg"
        alt="Resumate"
        width={48}
        height={48}
        priority
        className="hidden size-12 dark:block"
      />

      <p className="mt-8 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {code}
      </p>
      <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-balance">
        {title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
        {description}
      </p>

      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "mt-8 h-10 px-4 font-medium",
        )}
      >
        Voltar para o início
      </Link>
    </div>
  </main>
);
