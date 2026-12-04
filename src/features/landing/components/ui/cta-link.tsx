import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { SIGN_IN_PATH } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/cn";

type CtaLinkProps = {
  id?: string;
  size?: "sm" | "lg";
  className?: string;
};

/** Ação principal da página. Mesmo texto em todos os pontos de conversão. */
export const CtaLink = ({ id, size = "lg", className }: CtaLinkProps) => (
  <Link
    id={id}
    href={SIGN_IN_PATH}
    className={cn(
      "sk-enamel group inline-flex items-center justify-center gap-2 font-medium text-primary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
      size === "lg"
        ? "h-13 rounded-xl px-7 text-base"
        : "h-9 rounded-lg px-4 text-sm",
      className,
    )}
  >
    Começar meu currículo
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
    />
  </Link>
);
