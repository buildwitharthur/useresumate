import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/shared/components/ui/sonner";
import { env } from "@/shared/lib/env";

import "@/shared/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = env.NEXT_PUBLIC_SITE_URL;
const description =
  "Crie, edite e baixe seu currículo profissional com simplicidade e clareza no Resumate.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Resumate",
  title: {
    default: "Resumate | Crie seu currículo profissional",
    template: "%s | Resumate",
  },
  description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Resumate",
    title: "Resumate | Crie seu currículo profissional",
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
    title: "Resumate | Crie seu currículo profissional",
    description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#031218" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
