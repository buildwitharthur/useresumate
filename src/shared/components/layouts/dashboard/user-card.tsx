import { UserAvatar } from "./user-avatar";

export type DashboardUser = {
  name: string | null;
  email: string | null;
  image?: string | null;
};

type UserCardProps = {
  user: DashboardUser | null;
};

/** Avatar + nome (se houver) + e-mail. */
export const UserCard = ({ user }: UserCardProps) => {
  const title = user?.name || user?.email || "Visitante";
  const subtitle = user?.name ? user.email : null;

  return (
    <div className="flex min-w-0 items-center gap-3">
      <UserAvatar user={user} />
      <div className="min-w-0 text-sm leading-tight">
        <p className="truncate font-medium">{title}</p>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
};
