import type { Metadata } from "next";

import { NotFoundPage } from "@/shared/components/pages/not-found";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default NotFoundPage;
