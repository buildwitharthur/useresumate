import { cacheLife } from "next/cache";

/** Ano do copyright, recalculado uma vez por dia. */
export const getCurrentYear = async (): Promise<number> => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};
