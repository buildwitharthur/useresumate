import type { Metadata } from "next";
import { SignInPage } from "@/features/auth/sign-in/components/pages";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse sua conta do Resumate para gerenciar seus currículos.",
  robots: { index: false, follow: false },
};

export default SignInPage;
