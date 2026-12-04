"use client";

import { Download, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

// TODO: substituir os console.log pelas ações reais.
const actions = [
  {
    label: "Aumentar zoom",
    icon: ZoomIn,
    onClick: () => console.log("zoom-in"),
  },
  {
    label: "Diminuir zoom",
    icon: ZoomOut,
    onClick: () => console.log("zoom-out"),
  },
  {
    label: "Redefinir zoom",
    icon: RotateCcw,
    onClick: () => console.log("zoom-reset"),
  },
  {
    label: "Baixar currículo",
    icon: Download,
    onClick: () => console.log("download"),
  },
] as const;

export const ResumePreviewToolbar = () => {
  return (
    <div
      role="toolbar"
      aria-label="Controles da prévia"
      className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full border bg-card/90 p-1 shadow-sm backdrop-blur"
    >
      {actions.map(({ label, icon: Icon, onClick }) => (
        <Button
          key={label}
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          title={label}
          className="rounded-full"
          onClick={onClick}
        >
          <Icon />
        </Button>
      ))}
    </div>
  );
};
