"use client";

import { Copy } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

export const DuplicateResumeButton = () => {
  // TODO: duplicar o currículo.
  const handleClick = () => console.log("duplicate");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Duplicar currículo"
      title="Duplicar"
      onClick={handleClick}
    >
      <Copy />
    </Button>
  );
};
