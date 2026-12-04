import { Check } from "lucide-react";

import { ENTRY_PRICE } from "@/shared/constants/credit-plans";
import { formatPrice } from "@/shared/utils/format-price";

import { CtaLink } from "../cta-link";
import { HeroDemo } from "./hero-demo";

const guarantees = [
  "Veja tudo antes de pagar",
  "Sem mensalidade",
  `A partir de ${formatPrice(ENTRY_PRICE)}`,
];

export const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pt-8 pb-20 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pt-14 md:pb-28"
  >
    <div>
      <h1
        id="hero-title"
        className="font-heading text-[2.6rem] leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
      >
        Faça seu currículo online pronto para{" "}
        {/* Grifo de marca-texto, como o recrutador faria na folha. */}
        <span className="box-decoration-clone bg-[linear-gradient(transparent_58%,var(--accent)_58%,var(--accent)_92%,transparent_92%)] px-0.5">
          passar nos filtros
        </span>{" "}
        das vagas
      </h1>

      <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
        Preencha e veja seu currículo se montar na hora, em um modelo feito para
        ser lido por sistemas de recrutamento.
      </p>

      <CtaLink id="hero-cta" className="mt-9 w-full sm:w-auto" />

      <ul className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
        {guarantees.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check aria-hidden className="size-4 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>

    <HeroDemo />
  </section>
);
