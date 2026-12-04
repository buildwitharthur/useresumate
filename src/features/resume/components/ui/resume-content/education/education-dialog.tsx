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

import { EducationForm } from "./education-form";

const emptyEducation: ResumeEducation = {
  institution: "",
  degree: "",
  course: "",
  status: "",
};

type EducationDialogProps = {
  /** Elemento que abre o dialog, ex.: um `<Button>`. */
  trigger: ReactElement;
  /** Formação em edição. Sem ela, o dialog adiciona uma nova. */
  education?: ResumeEducation;
  onSave: (education: ResumeEducation) => void;
};

export const EducationDialog = ({
  trigger,
  education,
  onSave,
}: EducationDialogProps) => {
  const actionsRef = useRef<DialogPrimitive.Root.Actions>(null);
  const isEditing = !!education;

  const handleSubmit = (values: ResumeEducation) => {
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
            {isEditing ? "Editar formação" : "Adicionar formação"}
          </DialogTitle>
          <DialogDescription>
            Graduação, pós-graduação, MBA, mestrado ou doutorado.
          </DialogDescription>
        </DialogHeader>

        <EducationForm
          defaultValues={education ?? emptyEducation}
          submitLabel={isEditing ? "Salvar alterações" : "Adicionar"}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};
