import Link from "next/link";

import { Logo } from "./logo";
import { Nav } from "./nav";

type MobileHeaderProps = {
  credits: number;
};

export const MobileHeader = ({ credits }: MobileHeaderProps) => {
  return (
    <header className="sticky top-0 z-10 border-b bg-sidebar/95 backdrop-blur md:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <Logo />
        <Link
          href="/dashboard/settings"
          className="rounded-full border border-dashed bg-card px-3 py-1 text-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-medium tabular-nums">{credits}</span>{" "}
          <span className="text-muted-foreground">
            {credits === 1 ? "crédito" : "créditos"}
          </span>
        </Link>
      </div>
      <Nav className="overflow-x-auto px-3 pb-2" />
    </header>
  );
};
