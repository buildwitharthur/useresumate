/**
 * Formata um telefone brasileiro enquanto a pessoa digita.
 *
 * - Fixo (10 dígitos): (11) 3456-7890
 * - Celular (11 dígitos): (11) 98765-4321
 *
 * Ignora qualquer caractere que não seja número e limita a 11 dígitos.
 */
export const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;

  const ddd = digits.slice(0, 2);
  const number = digits.slice(2);
  // Celular tem 9 dígitos após o DDD (5 + 4); fixo tem 8 (4 + 4).
  const splitAt = number.length > 8 ? 5 : 4;

  if (number.length <= splitAt) return `(${ddd}) ${number}`;

  return `(${ddd}) ${number.slice(0, splitAt)}-${number.slice(splitAt)}`;
};
