import type { PropsWithChildren } from "react";

import {
  DashboardLayout,
  type DashboardUser,
} from "@/shared/components/layouts/dashboard";

export default ({ children }: PropsWithChildren) => {
  // TODO: substituir pelos dados da sessão e pelo saldo real de créditos.
  const user: DashboardUser | null = null;
  const credits = 0;

  return (
    <DashboardLayout user={user} credits={credits}>
      {children}
    </DashboardLayout>
  );
};
