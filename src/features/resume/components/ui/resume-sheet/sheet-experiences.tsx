import { formatPeriod } from "@/features/resume/utils/format-period";
import { sortExperiences } from "@/features/resume/utils/sort-experiences";
import { toLines } from "@/features/resume/utils/to-lines";
import { SheetSection } from "./sheet-section";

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
