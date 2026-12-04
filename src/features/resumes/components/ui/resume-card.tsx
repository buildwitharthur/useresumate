import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

type ResumeCardProps = ComponentProps<"button"> & {
  title: string;
  description?: ReactNode;
  badge?: ReactNode;
  icon?: LucideIcon;
  /** Com `href` o card vira um link; sem ele, um botão. */
  href?: string;
};

const cardClassName =
  "group block w-full overflow-hidden rounded-lg border bg-card text-left outline-none transition-colors hover:border-ring/40 focus-visible:ring-3 focus-visible:ring-ring/50";

export const ResumeCard = ({
  title,
  description,
  badge,
  icon: Icon,
  href,
  className,
  ...props
}: ResumeCardProps) => {
  const content = (
    <>
      <span
        aria-hidden
        className="grid aspect-4/3 place-items-center border-b bg-linear-to-br from-accent/50 to-muted/50 transition-opacity group-hover:opacity-80"
      >
        {Icon && <Icon className="size-6 text-primary" />}
      </span>

      <span className="flex items-start justify-between gap-3 p-4">
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">{title}</span>
          {description && (
            <span className="mt-1 block text-xs text-muted-foreground">
              {description}
            </span>
          )}
        </span>
        {badge}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn(cardClassName, className)}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={cn(cardClassName, className)} {...props}>
      {content}
    </button>
  );
};
