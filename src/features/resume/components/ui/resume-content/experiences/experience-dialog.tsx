"use client";

import type { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { type ReactElement, useRef } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";

import { ExperienceForm } from "./experience-form";

const emptyExperience: ResumeExperience = {
  role: "",
  company: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  activities: "",
};

type ExperienceDialogProps = {
  /** Elemento que abre o dialog, ex.: um `<Button>`. */
  trigger: ReactElement;
  /** Experiência em edição. Sem ela, o dialog adiciona uma nova. */
  experience?: ResumeExperience;
  onSave: (experience: ResumeExperience) => void;
};

export const ExperienceDialog = ({
  trigger,
  experience,
  onSave,
}: ExperienceDialogProps) => {
  const actionsRef = useRef<DialogPrimitive.Root.Actions>(null);
  const isEditing = !!experience;

  const handleSubmit = (values: ResumeExperience) => {
    onSave(values);
    actionsRef.current?.close();
  };

  return (
    <Dialog actionsRef={actionsRef}>
      <DialogTrigger render={trigger} />

      {/* O conteúdo é desmontado ao fechar, então o formulário sempre abre com os valores certos */}
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar experiência" : "Adicionar experiência"}
          </DialogTitle>
          <DialogDescription>
            Na folha, as experiências aparecem da mais recente para a mais
            antiga.
          </DialogDescription>
        </DialogHeader>

        <ExperienceForm
          defaultValues={experience ?? emptyExperience}
          submitLabel={isEditing ? "Salvar alterações" : "Adicionar"}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};
