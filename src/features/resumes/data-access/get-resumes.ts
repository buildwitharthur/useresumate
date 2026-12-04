import { desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { RESUMES_CACHE_TAG } from "@/shared/constants/cache-tags";
import { db } from "@/shared/db";
import { resumes } from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";

export type Resume = {
  id: string;
  title: string;
  status: ResumeStatus;
  updatedAt: Date;
};

/**
 * Currículos do usuário logado, do mais recente para o mais antigo. Sem
 * sessão, lança erro: a checagem fica junto do dado, não só no layout.
 *
 * `use cache: private` guarda o resultado só no navegador, por usuário, e
 * reaproveita a chamada dentro da mesma requisição.
 */
export const getResumes = async (): Promise<Resume[]> => {
  "use cache: private";
  cacheLife("minutes");
  cacheTag(RESUMES_CACHE_TAG);

  const user = await getOrThrowSession();

  return db
    .select({
      id: resumes.id,
      title: resumes.title,
      status: resumes.status,
      updatedAt: resumes.updatedAt,
    })
    .from(resumes)
    .where(eq(resumes.userId, user.id))
    .orderBy(desc(resumes.updatedAt));
};
