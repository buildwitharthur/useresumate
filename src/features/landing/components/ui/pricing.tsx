import { Check } from "lucide-react";

import { PLANS } from "@/shared/constants/credit-plans";
import { cn } from "@/shared/lib/cn";
import { formatPrice } from "@/shared/utils/format-price";
import { getPricePerCredit } from "@/shared/utils/get-price-per-credit";

import { CtaLink } from "./cta-link";

const terms = [
  "Pix ou cartão",
  "Créditos não expiram",
  "Reembolso de créditos não usados em até 7 dias",
];

export const Pricing = () => (
  <section
    id="preco"
    aria-labelledby="preco-title"
    className="border-y bg-card/60"
  >
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="max-w-2xl">
        <h2
          id="preco-title"
          className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Monte grátis. Pague só para baixar.
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          Cada crédito gera um PDF. Os créditos não expiram, e baixar de novo um
          PDF que você já gerou não custa nada.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
        {PLANS.map((plan) => (
          <PlanTicket key={plan.credits} plan={plan} />
        ))}
      </ul>

      <ul className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
        {terms.map((term) => (
          <li key={term} className="flex items-center gap-2">
            <Check aria-hidden className="size-4 text-primary" />
            {term}
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
        <CtaLink />
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          Você escolhe o pacote só na hora de baixar.
        </p>
      </div>
    </div>
  </section>
);

/** Ficha picotada, no mesmo desenho do saldo de créditos do painel. */
const PlanTicket = ({ plan }: { plan: Plan }) => {
  const { credits, price, description, recommended } = plan;
  const label = credits === 1 ? "1 crédito" : `${credits} créditos`;
  const perCredit =
    credits === 1
      ? "1 currículo"
      : `${formatPrice(getPricePerCredit(plan))} por currículo`;

  return (
    <li className={cn("sk-lift", recommended && "order-first md:order-none")}>
      <div className="ticket-notch flex h-full flex-col rounded-2xl bg-card [--notch-y:9rem]">
        <div
          className={cn(
            "h-36 rounded-t-2xl px-6 pt-6",
            recommended
              ? "sk-grain bg-primary text-primary-foreground"
              : "sk-grain",
          )}
        >
          <p className="flex items-center justify-between gap-3 text-sm font-medium">
            {label}
            {recommended && (
              <span className="rounded-full bg-primary-foreground/15 px-2.5 py-0.5 text-xs">
                Recomendado
              </span>
            )}
          </p>
          <p className="mt-3 font-heading text-4xl font-semibold tracking-tight tabular-nums">
            {formatPrice(price)}
          </p>
          <p
            className={cn(
              "mt-1 text-sm",
              recommended
                ? "text-primary-foreground/75"
                : "text-muted-foreground",
            )}
          >
            {perCredit}
          </p>
        </div>

        {/* Picote: fica exatamente na altura dos recortes (--notch-y). */}
        <div aria-hidden className="mx-4 border-t-2 border-dashed" />

        <p className="px-6 py-5 text-sm leading-relaxed">{description}</p>
      </div>
    </li>
  );
};
