"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { cn } from "@/shared/lib/cn";
import { getInitials } from "@/shared/utils/get-initials";
import type { DashboardUser } from "./user-card";

type UserAvatarProps = {
  user: DashboardUser | null;
  className?: string;
};

/** Foto da conta (ex.: Google) ou, sem foto, as iniciais. */
export const UserAvatar = ({ user, className }: UserAvatarProps) => {
  const label = user?.name || user?.email || "Visitante";

  return (
    <Avatar className={cn("size-8", className)}>
      {user?.image && <AvatarImage src={user.image} alt="" />}
      <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground">
        {getInitials(label)}
      </AvatarFallback>
    </Avatar>
  );
};
