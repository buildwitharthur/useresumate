/** Até duas iniciais em maiúscula. Ex.: "Mariana Costa" → "MC". */
export const getInitials = (value: string) =>
  value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
