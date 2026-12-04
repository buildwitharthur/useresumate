"use client";

import { GraduationCap, Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/shared/components/ui/button";

import { SectionTitle } from "../section-title";
import { EducationCard } from "./education-card";
import { EducationDialog } from "./education-dialog";

export const ResumeEducation = () => {
  const { control } = useFormContext<ResumeData>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "education",
  });

  return (
    <section aria-labelledby="education-title">
      <SectionTitle
        id="education-title"
        title="Formação acadêmica"
        icon={GraduationCap}
      />

      <div className="mt-4 space-y-2">
        {fields.map((field, index) => (
          <EducationCard
            key={field.id}
            education={field}
            onUpdate={(education) => update(index, education)}
            onRemove={() => remove(index)}
          />
        ))}

        <EducationDialog
          onSave={(education) => append(education)}
          trigger={
            <Button variant="outline" className="w-full">
              <Plus />
              Adicionar formação
            </Button>
          }
        />
      </div>
    </section>
  );
};
