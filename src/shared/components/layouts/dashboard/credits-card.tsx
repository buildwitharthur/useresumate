import { BuyCreditsDialog } from "./buy-credits-dialog";

const numberFormatter = new Intl.NumberFormat("pt-BR");

/** Número com separador de milhar brasileiro, ex.: 1200 → "1.200". */
const formatNumber = (value: number): string => numberFormatter.format(value);

type CreditsCardProps = {
  credits: number;
};

/**
 * Saldo de créditos em formato de "ficha" destacável: a linha picotada separa
 * o saldo da ação de recarga.
 */
export const CreditsCard = ({ credits }: CreditsCardProps) => {
  const empty = credits <= 0;

  return (
    <section
      aria-label="Saldo de créditos"
      className="relative rounded-lg border bg-card text-card-foreground"
    >
      <div className="px-4 pt-3.5 pb-3">
        <p className="text-xs text-muted-foreground">Seu saldo</p>
        <p className="mt-0.5 flex items-baseline gap-1.5">
          <span className="font-heading text-3xl leading-none font-semibold tabular-nums">
            {formatNumber(credits)}
          </span>
          <span className="text-sm text-muted-foreground">
            {credits === 1 ? "crédito" : "créditos"}
          </span>
        </p>
      </div>

      {/* Picote: linha tracejada com recortes nas bordas */}
      <div aria-hidden className="relative h-px">
        <div className="mx-3 border-t border-dashed" />
        <span className="absolute top-1/2 -left-px size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full border border-b-transparent border-l-transparent bg-sidebar" />
        <span className="absolute top-1/2 -right-px size-3.5 translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full border border-t-transparent border-r-transparent bg-sidebar" />
      </div>

      <BuyCreditsDialog
        trigger={
          <button
            type="button"
            className="flex h-10 w-full items-center justify-between rounded-b-lg px-4 text-sm font-medium text-primary outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {empty ? "Adicionar créditos" : "Recarregar"}
            <span aria-hidden>→</span>
          </button>
        }
      />
    </section>
  );
};
