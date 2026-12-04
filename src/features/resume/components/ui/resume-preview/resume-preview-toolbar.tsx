"use client";

import { Download, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useControls } from "react-zoom-pan-pinch";

import { Button } from "@/shared/components/ui/button";

const ZOOM_STEP = 0.2;

export const ResumePreviewToolbar = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  const actions = [
    {
      label: "Aumentar zoom",
      icon: ZoomIn,
      onClick: () => zoomIn(ZOOM_STEP),
    },
    {
      label: "Diminuir zoom",
      icon: ZoomOut,
      onClick: () => zoomOut(ZOOM_STEP),
    },
    {
      label: "Redefinir zoom",
      icon: RotateCcw,
      onClick: () => resetTransform(),
    },
    {
      label: "Baixar currículo",
      icon: Download,
      // TODO: gerar e baixar o currículo.
      onClick: () => console.log("download"),
    },
  ];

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
