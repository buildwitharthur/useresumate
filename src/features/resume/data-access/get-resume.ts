import { and, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { getResumeSchema } from "@/features/resume/schemas/get-resume-schema";
import { RESUME_CACHE_TAG } from "@/shared/constants/cache-tags";
import { db } from "@/shared/db";
import { resumes } from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";

export type ResumeDetails = {
  id: string;
  title: string;
  data: ResumeData;
};

/**
 * Currículo completo para o editor, só se for do usuário logado. Devolve
 * `null` quando o id é inválido, não existe ou é de outra pessoa: quem chama
 * decide mostrar o 404.
 *
 * `use cache: private` guarda o resultado só no navegador, por usuário.
 */
export const getResume = async (
  resumeId: string,
): Promise<ResumeDetails | null> => {
  "use cache: private";
  cacheLife("minutes");
  cacheTag(RESUME_CACHE_TAG(resumeId));

  const user = await getOrThrowSession();

  const input = getResumeSchema.safeParse({ resumeId });
  if (!input.success) return null;

  const resume = await db.query.resumes.findFirst({
    where: and(
      eq(resumes.id, input.data.resumeId),
      eq(resumes.userId, user.id),
    ),
    with: {
      experiences: { orderBy: (item, { asc }) => [asc(item.position)] },
      educations: { orderBy: (item, { asc }) => [asc(item.position)] },
      courses: { orderBy: (item, { asc }) => [asc(item.position)] },
    },
  });

  if (!resume) return null;

  return {
    id: resume.id,
    title: resume.title,
    data: {
      id: resume.id,
      title: resume.title,
      info: {
        fullName: resume.fullName,
        headline: resume.headline,
        email: resume.email,
        phone: resume.phone,
        address: resume.address,
        linkedin: resume.linkedin,
        portfolio: resume.portfolio,
      },
      summary: resume.summary,
      skills: resume.skills,
      experiences: resume.experiences.map((experience) => ({
        role: experience.role,
        company: experience.company,
        startDate: experience.startDate,
        endDate: experience.endDate,
        current: experience.current,
        description: experience.description,
        activities: experience.activities,
      })),
      education: resume.educations.map((education) => ({
        institution: education.institution,
        degree: education.degree,
        course: education.course,
        status: education.status,
      })),
      courses: resume.courses.map((course) => ({
        name: course.name,
        institution: course.institution,
        year: course.year,
      })),
    },
  };
};
