import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/cn";

/** Bloco pulsante que ocupa o lugar de um conteúdo enquanto ele carrega. */
export const Skeleton = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    aria-hidden="true"
    data-slot="skeleton"
    className={cn("animate-pulse rounded-md bg-muted", className)}
    {...props}
  />
);
