import type { PropsWithChildren } from "react";

import { getOrRedirectSession } from "@/shared/guards/get-or-redirect-session";

// Protege todo o /dashboard. A leitura da sessão fica dentro do Suspense
// criado pelo app/loading.tsx.
export default async ({ children }: PropsWithChildren) => {
  await getOrRedirectSession();
  return children;
};
