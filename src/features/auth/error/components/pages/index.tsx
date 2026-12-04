import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { AUTH_ERRORS } from "@/features/auth/error/constants/auth-errors";
import { getAuthError } from "@/features/auth/error/utils/get-auth-error";
import { AuthHeader } from "@/shared/components/layouts/auth/auth-header";
import { buttonVariants } from "@/shared/components/ui/button";
import { SIGN_IN_PATH } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/cn";

type SearchParams = Promise<{ error?: string | string[] }>;

type AuthErrorPageProps = {
  searchParams: SearchParams;
};

/** Destino do Auth.js (`pages.error`) quando o login falha. */
const AuthErrorPage = ({ searchParams }: AuthErrorPageProps) => {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-88">
        {/* `searchParams` é dinâmico: com cacheComponents precisa de Suspense. */}
        <Suspense fallback={<AuthHeader {...AUTH_ERRORS.Default} />}>
          <AuthErrorHeader searchParams={searchParams} />
        </Suspense>

        <Link
          href={SIGN_IN_PATH}
          className={cn(buttonVariants(), "mt-7 h-10 w-full gap-2 font-medium")}
        >
          <ArrowLeft aria-hidden className="size-4" />
          Voltar para o login
        </Link>
      </div>
    </main>
  );
};

const AuthErrorHeader = async ({ searchParams }: AuthErrorPageProps) => {
  const { error } = await searchParams;
  return <AuthHeader {...getAuthError(error)} />;
};

export default AuthErrorPage;
