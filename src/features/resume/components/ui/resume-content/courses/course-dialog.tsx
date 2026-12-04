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

import { CourseForm } from "./course-form";

const emptyCourse: ResumeCourse = {
  name: "",
  institution: "",
  year: "",
};

type CourseDialogProps = {
  /** Elemento que abre o dialog, ex.: um `<Button>`. */
  trigger: ReactElement;
  /** Curso em edição. Sem ele, o dialog adiciona um novo. */
  course?: ResumeCourse;
  onSave: (course: ResumeCourse) => void;
};

export const CourseDialog = ({
  trigger,
  course,
  onSave,
}: CourseDialogProps) => {
  const actionsRef = useRef<DialogPrimitive.Root.Actions>(null);
  const isEditing = !!course;

  const handleSubmit = (values: ResumeCourse) => {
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
            {isEditing ? "Editar curso" : "Adicionar curso"}
          </DialogTitle>
          <DialogDescription>
            Cursos livres, certificações e treinamentos relevantes para a vaga.
          </DialogDescription>
        </DialogHeader>

        <CourseForm
          defaultValues={course ?? emptyCourse}
          submitLabel={isEditing ? "Salvar alterações" : "Adicionar"}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};
