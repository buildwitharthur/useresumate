import { z } from "zod";

const MONTH_YEAR = /^(0[1-9]|1[0-2])\/\d{4}$/;
const MONTH_YEAR_MESSAGE = "Use o formato MM/AAAA";

export const experienceSchema = z
  .object({
    role: z.string().trim().min(1, "Informe o cargo"),
    company: z.string().trim().min(1, "Informe a empresa"),
    startDate: z.string().regex(MONTH_YEAR, MONTH_YEAR_MESSAGE),
    endDate: z.string(),
    current: z.boolean(),
    description: z.string(),
    activities: z.string(),
  })
  .refine(({ current, endDate }) => current || MONTH_YEAR.test(endDate), {
    path: ["endDate"],
    message: `${MONTH_YEAR_MESSAGE} ou marque como atual`,
  });
