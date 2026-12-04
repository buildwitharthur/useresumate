"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { SheetCourses } from "./sheet-courses";
import { SheetEducation } from "./sheet-education";
import { SheetExperiences } from "./sheet-experiences";
import { SheetHeader } from "./sheet-header";
import { SheetSkills } from "./sheet-skills";
import { SheetSummary } from "./sheet-summary";

/**
 * Folha A4 que reflete os dados do formulário em tempo real.
 *
 * Layout pensado para ATS: uma coluna, sem tabelas, ícones ou imagens, fonte
 * padrão, títulos de seção convencionais e texto real em HTML semântico
 * (h1/h2/h3, listas), para que o parser leia tudo na ordem certa.
 */
export const ResumeSheet = () => {
  const { control } = useFormContext<ResumeData>();
  const [info, summary, experiences, education, courses, skills] = useWatch({
    control,
    name: ["info", "summary", "experiences", "education", "courses", "skills"],
  });

  return (
    <article
      aria-label="Currículo"
      className="min-h-[297mm] w-[210mm] bg-white px-[14mm] py-[12.5mm] font-[Arial,Helvetica,sans-serif] text-[10.5pt] leading-[1.4] text-neutral-800 shadow-sm ring-1 ring-black/5"
    >
      <SheetHeader info={info} />
      <SheetSummary summary={summary} />
      <SheetExperiences experiences={experiences} />
      <SheetEducation education={education} />
      <SheetCourses courses={courses} />
      <SheetSkills skills={skills} />
    </article>
  );
};
