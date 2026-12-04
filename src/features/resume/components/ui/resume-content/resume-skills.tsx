import { Sparkles } from "lucide-react";

import { TagsField } from "@/shared/components/fields/tags-field";

import { SectionTitle } from "./section-title";

export const ResumeSkills = () => {
  return (
    <section aria-labelledby="skills-title">
      <SectionTitle
        id="skills-title"
        title="Habilidades e conhecimentos"
        icon={Sparkles}
      />

      <TagsField<ResumeData>
        name="skills"
        label="Separe por vírgula ou Enter"
        placeholder="Ex.: React, Inglês avançado, Scrum"
        className="mt-4"
      />
    </section>
  );
};
