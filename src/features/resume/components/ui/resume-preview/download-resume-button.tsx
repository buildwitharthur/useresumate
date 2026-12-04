"use client";

import { Download } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

export const DownloadResumeButton = () => {
  // TODO: gerar e baixar o currículo.
  const handleClick = () => console.log("download");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Baixar currículo"
      title="Baixar"
      onClick={handleClick}
    >
      <Download />
    </Button>
  );
};
