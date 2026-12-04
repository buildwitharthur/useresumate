import type { PropsWithChildren } from "react";

import { DashboardLayout } from "@/shared/components/layouts/dashboard";
import { getCurrentUser } from "@/shared/data-access/get-current-user";

// A sessão já foi lida no layout de /dashboard e vem do cache privado, então
// ler de novo aqui não repete a consulta.
export default async ({ children }: PropsWithChildren) => {
  const user = await getCurrentUser();
  const credits = user?.credits ?? 0;
  return (
    <DashboardLayout user={user} credits={credits}>
      {children}
    </DashboardLayout>
  );
};
