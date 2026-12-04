"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { experienceSchema } from "@/features/resume/schemas/experience-schema";
import { CheckboxField } from "@/shared/components/fields/checkbox-field";
import { InputField } from "@/shared/components/fields/input-field";
import { TextareaField } from "@/shared/components/fields/textarea-field";
import { Button } from "@/shared/components/ui/button";
import { DialogClose, DialogFooter } from "@/shared/components/ui/dialog";

/**
 * Formata mês/ano enquanto a pessoa digita. Ex.: "012024" → "01/2024".
 *
 * Ignora qualquer caractere que não seja número e limita a 6 dígitos.
 */
const formatMonthYear = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 6);

  if (digits.length <= 2) return digits;

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

type ExperienceFormProps = {
  defaultValues: ResumeExperience;
  submitLabel: string;
  onSubmit: (experience: ResumeExperience) => void;
};

export const ExperienceForm = ({
  defaultValues,
  submitLabel,
  onSubmit,
}: ExperienceFormProps) => {
  const methods = useForm<ResumeExperience>({
    defaultValues,
    resolver: zodResolver(experienceSchema),
  });
  const isCurrent = useWatch({ control: methods.control, name: "current" });

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-x-3 gap-y-4"
      >
        <InputField<ResumeExperience>
          name="role"
          label="Cargo"
          placeholder="Ex.: Dev Front-end"
        />
        <InputField<ResumeExperience>
          name="company"
          label="Empresa"
          placeholder="Ex.: Acme Ltda."
        />
        <InputField<ResumeExperience>
          name="startDate"
          label="Início"
          placeholder="MM/AAAA"
          inputMode="numeric"
          format={formatMonthYear}
        />
        <InputField<ResumeExperience>
          name="endDate"
          label="Término"
          placeholder={isCurrent ? "Atual" : "MM/AAAA"}
          inputMode="numeric"
          format={formatMonthYear}
          disabled={isCurrent}
        />
        <CheckboxField<ResumeExperience>
          name="current"
          label="Trabalho aqui atualmente"
          className="col-span-2"
        />
        <TextareaField<ResumeExperience>
          name="description"
          label="Descrição"
          placeholder="Breve descrição das atividades ou missão do cargo."
          className="col-span-2"
        />
        <TextareaField<ResumeExperience>
          name="activities"
          label="Atividades e entregas"
          placeholder={
            "Uma por linha. Ex.:\nReduzi o tempo de carregamento em 40%\nLiderei a migração para TypeScript"
          }
          className="col-span-2"
          textareaClassName="min-h-24"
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
