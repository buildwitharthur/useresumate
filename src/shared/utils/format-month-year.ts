/**
 * Formata mês/ano enquanto a pessoa digita. Ex.: "012024" → "01/2024".
 *
 * Ignora qualquer caractere que não seja número e limita a 6 dígitos.
 */
export const formatMonthYear = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 6);

  if (digits.length <= 2) return digits;

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};
