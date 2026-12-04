import { BuyCreditsDialog } from "./buy-credits-dialog";
import { Logo } from "./logo";
import { Nav } from "./nav";
import type { DashboardUser } from "./user-card";
import { UserMenu } from "./user-menu";

type MobileHeaderProps = {
  user: DashboardUser | null;
  credits: number;
};

export const MobileHeader = ({ user, credits }: MobileHeaderProps) => {
  return (
    <header className="sticky top-0 z-10 border-b bg-sidebar/95 backdrop-blur md:hidden">
      <div className="flex h-14 items-center justify-between gap-3 px-4">
        <Logo />
        <div className="flex items-center gap-2.5">
          <BuyCreditsDialog
            trigger={
              <button
                type="button"
                aria-label={`Saldo: ${credits} ${credits === 1 ? "crédito" : "créditos"}. Comprar créditos`}
                className="rounded-full border border-dashed bg-card px-3 py-1 text-xs outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="font-medium tabular-nums">{credits}</span>{" "}
                <span className="text-muted-foreground">
                  {credits === 1 ? "crédito" : "créditos"}
                </span>
              </button>
            }
          />
          <UserMenu user={user} compact />
        </div>
      </div>
      <Nav className="overflow-x-auto px-3 pb-2" />
    </header>
  );
};
