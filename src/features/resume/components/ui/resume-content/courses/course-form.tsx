"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

import { courseSchema } from "@/features/resume/schemas/course-schema";
import { InputField } from "@/shared/components/fields/input-field";
import { Button } from "@/shared/components/ui/button";
import { DialogClose, DialogFooter } from "@/shared/components/ui/dialog";

/** Mantém só números e limita a 4 dígitos. Ex.: "2024a" → "2024". */
const formatYear = (value: string) => value.replace(/\D/g, "").slice(0, 4);

type CourseFormProps = {
  defaultValues: ResumeCourse;
  submitLabel: string;
  onSubmit: (course: ResumeCourse) => void;
};

export const CourseForm = ({
  defaultValues,
  submitLabel,
  onSubmit,
}: CourseFormProps) => {
  const methods = useForm<ResumeCourse>({
    defaultValues,
    resolver: zodResolver(courseSchema),
  });

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-x-3 gap-y-4"
      >
        <InputField<ResumeCourse>
          name="name"
          label="Curso ou certificação"
          placeholder="Ex.: AWS Certified Cloud Practitioner"
          className="col-span-2"
        />
        <InputField<ResumeCourse>
          name="institution"
          label="Instituição"
          placeholder="Ex.: Amazon Web Services"
        />
        <InputField<ResumeCourse>
          name="year"
          label="Ano"
          placeholder="AAAA"
          inputMode="numeric"
          format={formatYear}
        />

        <DialogFooter className="col-span-2">
          <DialogClose render={<Button variant="outline" />}>
            Cancelar
          </DialogClose>
          <Button type="submit">{submitLabel}</Button>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};
