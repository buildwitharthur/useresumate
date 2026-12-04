"use client";

import { BriefcaseBusiness, Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/shared/components/ui/button";

import { SectionTitle } from "../section-title";
import { ExperienceCard } from "./experience-card";
import { ExperienceDialog } from "./experience-dialog";

export const ResumeExperiences = () => {
  const { control } = useFormContext<ResumeData>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "experiences",
  });

  return (
    <section aria-labelledby="experiences-title">
      <SectionTitle
        id="experiences-title"
        title="Experiências"
        icon={BriefcaseBusiness}
      />

      <div className="mt-4 space-y-2">
        {fields.map((field, index) => (
          <ExperienceCard
            key={field.id}
            experience={field}
            onUpdate={(experience) => update(index, experience)}
            onRemove={() => remove(index)}
          />
        ))}

        <ExperienceDialog
          onSave={(experience) => append(experience)}
          trigger={
            <Button variant="outline" className="w-full">
              <Plus />
              Adicionar experiência
            </Button>
          }
        />
      </div>
    </section>
  );
};
