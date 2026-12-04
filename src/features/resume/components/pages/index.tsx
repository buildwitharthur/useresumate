import { notFound } from "next/navigation";

import { ResumeContent } from "@/features/resume/components/ui/resume-content";
import { getResume } from "@/features/resume/data-access/get-resume";

type ResumePageProps = {
  resumeId: string;
};

// O loading.tsx da rota cobre a espera da consulta.
export const ResumePage = async ({ resumeId }: ResumePageProps) => {
  const resume = await getResume(resumeId);
  if (!resume) notFound();

  return (
    <main>
      <ResumeContent resume={resume.data} />
    </main>
  );
};
