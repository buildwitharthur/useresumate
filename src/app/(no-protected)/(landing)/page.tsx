import type { Metadata } from "next";
import LandingPage from "@/features/landing/components/pages";

const title = "Fazer Currículo Online Pronto para ATS | Resumate";
const description =
  "Crie seu currículo profissional em minutos, num modelo lido corretamente por sistemas de recrutamento. Veja antes de pagar, sem mensalidade. Baixe em PDF.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  // `openGraph` e `twitter` substituem os do layout por inteiro: repetir tudo.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Resumate",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Resumate — Crie seu currículo profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default LandingPage;
