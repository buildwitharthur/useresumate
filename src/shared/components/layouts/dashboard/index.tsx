import type { ReactNode } from "react";

import { MobileHeader } from "./mobile-header";
import { Sidebar } from "./sidebar";
import type { DashboardUser } from "./user-card";

export type { DashboardUser };

type DashboardLayoutProps = {
  children: ReactNode;
  user: DashboardUser | null;
  credits?: number;
};

export const DashboardLayout = ({
  children,
  user,
  credits = 0,
}: DashboardLayoutProps) => {
  return (
    <div className="flex min-h-dvh flex-1">
      <Sidebar user={user} credits={credits} />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader user={user} credits={credits} />
        <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 md:px-10 md:py-10">
          {children}
        </div>
      </div>
    </div>
  );
};
