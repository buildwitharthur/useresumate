const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Centavos em reais, ex.: 990 → "R$ 9,90". */
export const formatPrice = (cents: number): string => brl.format(cents / 100);
