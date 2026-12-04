import { SheetSection } from "./sheet-section";

type SheetSkillsProps = {
  skills: string[];
};

export const SheetSkills = ({ skills }: SheetSkillsProps) => (
  <SheetSection
    title="Habilidades e conhecimentos"
    isEmpty={skills.length === 0}
  >
    <ul>
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  </SheetSection>
);
