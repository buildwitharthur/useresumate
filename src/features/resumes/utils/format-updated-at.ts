const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** Data curta da última edição, ex.: "4 de dez. de 2026". */
export const formatUpdatedAt = (date: Date): string =>
  dateFormatter.format(date);
