import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/cn";

/**
 * Bloco que ocupa o lugar de um conteúdo enquanto ele carrega: trilho
 * levemente cavado com brilho deslizando (`sk-skeleton` no globals.css).
 */
export const Skeleton = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    aria-hidden="true"
    data-slot="skeleton"
    className={cn("sk-skeleton rounded-md", className)}
    {...props}
  />
);
