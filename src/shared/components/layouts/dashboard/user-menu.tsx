"use client";

import { ChevronsUpDown, UserRound } from "lucide-react";
import type { User } from "next-auth";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { cn } from "@/shared/lib/cn";

import { UserAvatar } from "./user-avatar";
import { UserCard } from "./user-card";

type UserMenuProps = {
  user: User | null;
  /** Só o avatar, para o header do celular. */
  compact?: boolean;
};

export const UserMenu = ({ user, compact = false }: UserMenuProps) => {
  const handleManageAccount = () => {
    // TODO: abrir a tela/diálogo de conta.
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Menu da conta"
        className={cn(
          "outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
          compact
            ? "rounded-full"
            : "flex w-full items-center gap-2 rounded-md p-1.5 text-left hover:bg-sidebar-accent/50 data-popup-open:bg-sidebar-accent/50",
        )}
      >
        {compact ? (
          <UserAvatar user={user} />
        ) : (
          <>
            <span className="min-w-0 flex-1">
              <UserCard user={user} />
            </span>
            <ChevronsUpDown
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground"
            />
          </>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side={compact ? "bottom" : "top"}
        align={compact ? "end" : "start"}
        sideOffset={8}
        className={cn("ring-0", compact ? "w-60" : "min-w-60")}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-2 text-foreground">
            <UserCard user={user} />
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleManageAccount}>
          <UserRound />
          Gerenciar conta
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
