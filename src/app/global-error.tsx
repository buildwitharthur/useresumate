"use client";

import { ErrorPage } from "@/shared/components/pages/error";

import "@/shared/styles/globals.css";

/** Substitui o layout raiz quando o erro acontece nele: precisa de <html> e <body>. */
export default function GlobalError() {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <ErrorPage />
      </body>
    </html>
  );
}
