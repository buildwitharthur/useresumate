import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/cn";

type SectionTitleProps = Omit<ComponentProps<"h2">, "children"> & {
  title: string;
  icon?: LucideIcon;
};

export const SectionTitle = ({
  title,
  icon: Icon,
  className,
  ...props
}: SectionTitleProps) => {
  return (
    <h2
      className={cn(
        "flex items-center gap-2 font-heading text-lg font-semibold",
        className,
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden className="size-4.5 text-primary" />}
      {title}
    </h2>
  );
};
