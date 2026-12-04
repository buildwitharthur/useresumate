const numberFormatter = new Intl.NumberFormat("pt-BR");

/** Número com separador de milhar brasileiro, ex.: 1200 → "1.200". */
export const formatNumber = (value: number): string =>
  numberFormatter.format(value);
