import type { Metadata } from "next";
import VerifyPage from "@/features/auth/verify/components/pages";

export const metadata: Metadata = {
  title: "Verificar acesso",
  description:
    "Confirme seu acesso ao Resumate usando o link enviado por e-mail.",
  robots: { index: false, follow: false },
};

export default VerifyPage;
