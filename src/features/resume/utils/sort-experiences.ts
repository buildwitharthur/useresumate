/** Converte "MM/AAAA" em um número comparável. Datas incompletas valem 0. */
const toMonthIndex = (value: string) => {
  const match = /^(\d{2})\/(\d{4})$/.exec(value);

  return match ? Number(match[2]) * 12 + Number(match[1]) : 0;
};

/**
 * Ordena da experiência mais recente para a mais antiga:
 * primeiro as atuais, depois pela data de término e, no empate, pela de início.
 */
export const sortExperiences = (experiences: ResumeExperience[]) =>
  [...experiences].sort((a, b) => {
    const endA = a.current ? Number.POSITIVE_INFINITY : toMonthIndex(a.endDate);
    const endB = b.current ? Number.POSITIVE_INFINITY : toMonthIndex(b.endDate);

    if (endA !== endB) return endB - endA;

    return toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
  });
