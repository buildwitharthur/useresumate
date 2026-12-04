import { cacheLife } from "next/cache";

import { LandingLogo } from "./landing-logo";

/** Ano do copyright, recalculado uma vez por dia. */
const getCurrentYear = async (): Promise<number> => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

export const LandingFooter = async () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <LandingLogo />
      <nav aria-label="Rodapé">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href="#como-funciona" className="hover:text-foreground">
              Como funciona
            </a>
          </li>
          <li>
            <a href="#preco" className="hover:text-foreground">
              Preço
            </a>
          </li>
          <li>
            <a href="#duvidas" className="hover:text-foreground">
              Dúvidas
            </a>
          </li>
        </ul>
      </nav>
      <p>© {await getCurrentYear()} Resumate</p>
    </div>
  </footer>
);
