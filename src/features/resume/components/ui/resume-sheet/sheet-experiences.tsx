import { formatPeriod } from "@/shared/utils/format-period";

import { SheetSection } from "./sheet-section";

/** Converte "MM/AAAA" em um número comparável. Datas incompletas valem 0. */
const toMonthIndex = (value: string): number => {
  const match = /^(\d{2})\/(\d{4})$/.exec(value);

  return match ? Number(match[2]) * 12 + Number(match[1]) : 0;
};

/**
 * Ordena da experiência mais recente para a mais antiga:
 * primeiro as atuais, depois pela data de término e, no empate, pela de início.
 */
const sortExperiences = (experiences: ResumeExperience[]): ResumeExperience[] =>
  [...experiences].sort((a, b) => {
    const endA = a.current ? Number.POSITIVE_INFINITY : toMonthIndex(a.endDate);
    const endB = b.current ? Number.POSITIVE_INFINITY : toMonthIndex(b.endDate);

    if (endA !== endB) return endB - endA;

    return toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
  });

/** Quebra um texto em linhas, sem espaços nas pontas e sem linhas vazias. */
const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

type SheetExperiencesProps = {
  experiences: ResumeExperience[];
};

export const SheetExperiences = ({ experiences }: SheetExperiencesProps) => (
  <SheetSection
    title="Histórico profissional"
    isEmpty={experiences.length === 0}
  >
    <div className="space-y-[3.5mm]">
      {sortExperiences(experiences).map((experience, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista só de leitura, reordenada a cada render
        <ExperienceItem key={index} experience={experience} />
      ))}
    </div>
  </SheetSection>
);

const ExperienceItem = ({ experience }: { experience: ResumeExperience }) => {
  const { role, company, description, startDate, endDate, current } =
    experience;
  const period = formatPeriod(startDate, endDate, current);
  const activities = toLines(experience.activities);

  return (
    <div>
      {/* Texto lido pelo ATS: "Cargo | período" */}
      {(role || period) && (
        <h3>
          <span className="font-bold text-neutral-950">{role}</span>
          {role && period && " | "}
          {period && <span className="text-neutral-600">{period}</span>}
        </h3>
      )}

      {company && <p className="text-neutral-700">{company}</p>}
      {description && <p className="mt-[0.7mm]">{description}</p>}

      {activities.length > 0 && (
        <ul className="mt-[0.7mm] list-disc pl-[5.6mm] marker:text-neutral-400">
          {activities.map((activity, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: linhas podem se repetir
            <li key={index}>{activity}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
