import { ArrowLeft, MailCheck } from "lucide-react";
import Link from "next/link";
import { AuthHeader } from "@/shared/components/layouts/auth/auth-header";
import { buttonVariants } from "@/shared/components/ui/button";
import { SIGN_IN_PATH } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/cn";

/**
 * Tela exibida pelo Auth.js (`pages.verifyRequest`) depois que o link mágico
 * é enviado.
 */
const VerifyPage = () => {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-88">
        <AuthHeader
          title="Confira seu e-mail"
          description="Enviamos um link de acesso para o seu e-mail. Clique nele para entrar no Resumate."
        />

        <div className="mt-7 flex gap-3.5 rounded-xl border bg-card p-4 text-sm">
          <MailCheck
            aria-hidden
            className="mt-0.5 size-5 shrink-0 text-primary"
          />
          <ul className="grid gap-2 leading-relaxed text-muted-foreground">
            <li>O link vale por 24 horas e só pode ser usado uma vez.</li>
            <li>Não chegou? Procure na caixa de spam ou de promoções.</li>
          </ul>
        </div>

        <Link
          href={SIGN_IN_PATH}
          className={cn(buttonVariants(), "mt-6 h-10 w-full gap-2 font-medium")}
        >
          <ArrowLeft aria-hidden className="size-4" />
          Usar outro e-mail
        </Link>
      </div>
    </main>
  );
};

export default VerifyPage;
