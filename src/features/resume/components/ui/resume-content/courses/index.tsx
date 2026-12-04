"use client";

import { Award, Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/shared/components/ui/button";

import { SectionTitle } from "../section-title";
import { CourseCard } from "./course-card";
import { CourseDialog } from "./course-dialog";

export const ResumeCourses = () => {
  const { control } = useFormContext<ResumeData>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "courses",
  });

  return (
    <section aria-labelledby="courses-title">
      <SectionTitle
        id="courses-title"
        title="Cursos e certificações"
        icon={Award}
      />

      <div className="mt-4 space-y-2">
        {fields.map((field, index) => (
          <CourseCard
            key={field.id}
            course={field}
            onUpdate={(course) => update(index, course)}
            onRemove={() => remove(index)}
          />
        ))}

        <CourseDialog
          onSave={(course) => append(course)}
          trigger={
            <Button variant="outline" className="w-full">
              <Plus />
              Adicionar curso
            </Button>
          }
        />
      </div>
    </section>
  );
};
