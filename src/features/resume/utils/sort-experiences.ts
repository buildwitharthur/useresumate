import { toMonthIndex } from "./to-month-index";

/**
 * Ordena da experiência mais recente para a mais antiga:
 * primeiro as atuais, depois pela data de término e, no empate, pela de início.
 */
export const sortExperiences = (
  experiences: ResumeExperience[],
): ResumeExperience[] =>
  [...experiences].sort((a, b) => {
    const endA = a.current ? Number.POSITIVE_INFINITY : toMonthIndex(a.endDate);
    const endB = b.current ? Number.POSITIVE_INFINITY : toMonthIndex(b.endDate);

    if (endA !== endB) return endB - endA;

    return toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
  });
