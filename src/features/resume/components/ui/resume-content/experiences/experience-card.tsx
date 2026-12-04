"use client";

import { Pencil, Trash2 } from "lucide-react";

import { formatPeriod } from "@/features/resume/utils/format-period";
import { joinFilled } from "@/features/resume/utils/join-filled";
import { Button } from "@/shared/components/ui/button";

import { ExperienceDialog } from "./experience-dialog";

type ExperienceCardProps = {
  experience: ResumeExperience;
  onUpdate: (experience: ResumeExperience) => void;
  onRemove: () => void;
};

export const ExperienceCard = ({
  experience,
  onUpdate,
  onRemove,
}: ExperienceCardProps) => {
  const { role, company, startDate, endDate, current } = experience;
  const details = joinFilled(
    [company, formatPeriod(startDate, endDate, current)],
    " · ",
  );

  return (
    <div className="flex items-center gap-2 rounded-lg border p-3 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{role}</p>
        {details && (
          <p className="truncate text-xs text-muted-foreground">{details}</p>
        )}
      </div>

      <ExperienceDialog
        experience={experience}
        onSave={onUpdate}
        trigger={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Editar ${role}`}
            title="Editar"
          >
            <Pencil />
          </Button>
        }
      />
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remover ${role}`}
        title="Remover"
        className="hover:bg-destructive/10 hover:text-destructive"
        onClick={onRemove}
      >
        <Trash2 />
      </Button>
    </div>
  );
};
