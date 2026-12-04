/** Quebra um texto em linhas, sem espaços nas pontas e sem linhas vazias. */
export const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
