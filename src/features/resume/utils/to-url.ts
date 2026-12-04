/** Garante o protocolo do link. Ex.: "maria.dev" → "https://maria.dev". */
export const toUrl = (value: string) =>
  /^https?:\/\//.test(value) ? value : `https://${value}`;
