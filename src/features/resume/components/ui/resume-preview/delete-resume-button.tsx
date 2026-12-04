"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

export const DeleteResumeButton = () => {
  // TODO: confirmar e excluir o currículo.
  const handleClick = () => console.log("delete");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Excluir currículo"
      title="Excluir"
      className="hover:bg-destructive/10 hover:text-destructive"
      onClick={handleClick}
    >
      <Trash2 />
    </Button>
  );
};
