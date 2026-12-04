import Link from "next/link";

import { SIGN_IN_PATH } from "@/shared/constants/routes";

import { CtaLink } from "./cta-link";
import { LandingLogo } from "./landing-logo";

const links = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#preco", label: "Preço" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const LandingHeader = () => (
  <header className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
    <LandingLogo />

    <nav aria-label="Seções da página" className="hidden md:block">
      <ul className="flex items-center gap-8 text-sm text-muted-foreground">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <div className="flex items-center gap-5">
      <Link
        href={SIGN_IN_PATH}
        className="rounded-sm text-sm font-medium outline-none transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Entrar
      </Link>
      <CtaLink size="sm" className="hidden md:inline-flex" />
    </div>
  </header>
);
