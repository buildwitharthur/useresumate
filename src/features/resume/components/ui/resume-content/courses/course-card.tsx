"use client";

import { Pencil, Trash2 } from "lucide-react";

import { joinFilled } from "@/features/resume/utils/join-filled";
import { Button } from "@/shared/components/ui/button";

import { CourseDialog } from "./course-dialog";

type CourseCardProps = {
  course: ResumeCourse;
  onUpdate: (course: ResumeCourse) => void;
  onRemove: () => void;
};

export const CourseCard = ({ course, onUpdate, onRemove }: CourseCardProps) => {
  const { name, institution, year } = course;
  const details = joinFilled([institution, year], " · ");

  return (
    <div className="flex items-center gap-2 rounded-lg border p-3 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{name}</p>
        {details && (
          <p className="truncate text-xs text-muted-foreground">{details}</p>
        )}
      </div>

      <CourseDialog
        course={course}
        onSave={onUpdate}
        trigger={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Editar ${name}`}
            title="Editar"
          >
            <Pencil />
          </Button>
        }
      />
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remover ${name}`}
        title="Remover"
        className="hover:bg-destructive/10 hover:text-destructive"
        onClick={onRemove}
      >
        <Trash2 />
      </Button>
    </div>
  );
};
