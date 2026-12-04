import { FileText } from "lucide-react";

import { getResumes } from "@/features/resumes/data-access/get-resumes";

import { AddResume } from "./add-resume";
import { ResumeCard } from "./resume-card";
import { ResumeStatusBadge } from "./resume-status-badge";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** Data curta da última edição, ex.: "4 de dez. de 2026". */
const formatUpdatedAt = (date: Date): string => dateFormatter.format(date);

export const ResumeList = async () => {
  const resumes = await getResumes();

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li>
        <AddResume />
      </li>
      {resumes.map((resume) => (
        <li key={resume.id}>
          <ResumeCard
            href={`/dashboard/resumes/${resume.id}`}
            icon={FileText}
            title={resume.title}
            description={
              <>
                Editado em{" "}
                <time dateTime={resume.updatedAt.toISOString()}>
                  {formatUpdatedAt(resume.updatedAt)}
                </time>
              </>
            }
            badge={<ResumeStatusBadge status={resume.status} />}
          />
        </li>
      ))}
    </ul>
  );
};
