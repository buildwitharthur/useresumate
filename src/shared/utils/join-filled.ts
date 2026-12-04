/** Junta só os valores preenchidos. Ex.: `joinFilled(["a", "", "b"], " | ")` → "a | b". */
export const joinFilled = (values: string[], separator: string) =>
  values.filter(Boolean).join(separator);
