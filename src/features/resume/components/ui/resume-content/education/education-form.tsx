"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

import { educationSchema } from "@/features/resume/schemas/education-schema";
import { InputField } from "@/shared/components/fields/input-field";
import { Button } from "@/shared/components/ui/button";
import { DialogClose, DialogFooter } from "@/shared/components/ui/dialog";

type EducationFormProps = {
  defaultValues: ResumeEducation;
  submitLabel: string;
  onSubmit: (education: ResumeEducation) => void;
};

export const EducationForm = ({
  defaultValues,
  submitLabel,
  onSubmit,
}: EducationFormProps) => {
  const methods = useForm<ResumeEducation>({
    defaultValues,
    resolver: zodResolver(educationSchema),
  });

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-x-3 gap-y-4"
      >
        <InputField<ResumeEducation>
          name="course"
          label="Curso"
          placeholder="Ex.: Ciência da Computação"
          className="col-span-2"
        />
        <InputField<ResumeEducation>
          name="institution"
          label="Instituição"
          placeholder="Ex.: USP"
        />
        <InputField<ResumeEducation>
          name="degree"
          label="Tipo de curso"
          placeholder="Ex.: Graduação"
        />
        <InputField<ResumeEducation>
          name="status"
          label="Status"
          placeholder="Ex.: Concluído em 2020 ou Em andamento, previsão 2026"
          className="col-span-2"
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
