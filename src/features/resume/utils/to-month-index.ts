/** Converte "MM/AAAA" em um número comparável. Datas incompletas valem 0. */
export const toMonthIndex = (value: string): number => {
  const match = /^(\d{2})\/(\d{4})$/.exec(value);

  return match ? Number(match[2]) * 12 + Number(match[1]) : 0;
};
