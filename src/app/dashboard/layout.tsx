import { DashboardLayout } from "@/shared/components/layouts/dashboard";

import { PropsWithChildren } from "react";

export default ({ children }: PropsWithChildren) => {
  const user = null;
  return <DashboardLayout user={user}>{children}</DashboardLayout>;
};
