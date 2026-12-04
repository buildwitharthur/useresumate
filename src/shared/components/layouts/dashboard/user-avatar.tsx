"use client";

import type { User } from "next-auth";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { cn } from "@/shared/lib/cn";

/** Até duas iniciais em maiúscula. Ex.: "Mariana Costa" → "MC". */
const getInitials = (value: string) =>
  value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

type UserAvatarProps = {
  user: User | null;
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
