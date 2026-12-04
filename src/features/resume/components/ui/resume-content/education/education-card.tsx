"use client";

import { Pencil, Trash2 } from "lucide-react";

import { joinFilled } from "@/features/resume/utils/join-filled";
import { Button } from "@/shared/components/ui/button";

import { EducationDialog } from "./education-dialog";

type EducationCardProps = {
  education: ResumeEducation;
  onUpdate: (education: ResumeEducation) => void;
  onRemove: () => void;
};

export const EducationCard = ({
  education,
  onUpdate,
  onRemove,
}: EducationCardProps) => {
  const { course, institution, degree } = education;
  const details = joinFilled([institution, degree], " · ");

  return (
    <div className="flex items-center gap-2 rounded-lg border p-3 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{course}</p>
        {details && (
          <p className="truncate text-xs text-muted-foreground">{details}</p>
        )}
      </div>

      <EducationDialog
        education={education}
        onSave={onUpdate}
        trigger={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Editar ${course}`}
            title="Editar"
          >
            <Pencil />
          </Button>
        }
      />
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remover ${course}`}
        title="Remover"
        className="hover:bg-destructive/10 hover:text-destructive"
        onClick={onRemove}
      >
        <Trash2 />
      </Button>
    </div>
  );
};
