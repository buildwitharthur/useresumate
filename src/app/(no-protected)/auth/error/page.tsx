import type { Metadata } from "next";
import AuthErrorPage from "@/features/auth/error/components/pages";

export const metadata: Metadata = {
  title: "Erro ao entrar",
  description: "Não foi possível concluir o acesso ao Resumate.",
  robots: { index: false, follow: false },
};

export default AuthErrorPage;
