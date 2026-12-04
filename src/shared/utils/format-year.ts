/** Mantém só números e limita a 4 dígitos. Ex.: "2024a" → "2024". */
export const formatYear = (value: string) =>
  value.replace(/\D/g, "").slice(0, 4);
