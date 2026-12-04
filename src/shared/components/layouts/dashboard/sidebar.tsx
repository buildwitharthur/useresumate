import { CreditsCard } from "./credits-card";
import { Logo } from "./logo";
import { Nav } from "./nav";
import type { DashboardUser } from "./user-card";
import { UserMenu } from "./user-menu";

type SidebarProps = {
  user: DashboardUser | null;
  credits: number;
};

export const Sidebar = ({ user, credits }: SidebarProps) => {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex h-16 items-center px-5">
        <Logo />
      </div>

      <Nav className="px-3 pt-2" />

      <div className="mt-auto flex flex-col gap-4 p-4">
        <CreditsCard credits={credits} />
        <div className="border-t pt-3">
          <UserMenu user={user} />
        </div>
      </div>
    </aside>
  );
};
