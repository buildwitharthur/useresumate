export type DashboardUser = {
  name: string | null;
  email: string | null;
};

type UserCardProps = {
  user: DashboardUser | null;
};

const getInitials = (value: string) =>
  value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export const UserCard = ({ user }: UserCardProps) => {
  const name = user?.name || user?.email || "Visitante";

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
      >
        {getInitials(name)}
      </span>
      <div className="min-w-0 text-sm leading-tight">
        <p className="truncate font-medium">{name}</p>
        {user?.name && user.email && (
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        )}
      </div>
    </div>
  );
};
