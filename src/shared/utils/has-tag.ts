/** Compara sem diferenciar maiúsculas, para não repetir "React" e "react". */
export const hasTag = (tags: string[], value: string): boolean =>
  tags.some((tag) => tag.toLowerCase() === value.toLowerCase());
