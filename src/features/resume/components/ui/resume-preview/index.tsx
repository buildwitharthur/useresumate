"use client";

import { useWatch } from "react-hook-form";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { ResumeSheet } from "../resume-sheet";
import { ResumePreviewHeader } from "./resume-preview-header";
import { ResumePreviewToolbar } from "./resume-preview-toolbar";

/** Área da prévia: header de ações, folha A4 com zoom/pan e toolbar flutuante. */
export const ResumePreview = () => {
  const [resumeId, title] = useWatch<ResumeData, ["id", "title"]>({
    name: ["id", "title"],
  });

  return (
    <section aria-label="Prévia do currículo" className="flex h-full flex-col">
      <ResumePreviewHeader resumeId={resumeId} title={title} />

      <div className="relative min-h-0 flex-1 bg-muted">
        <TransformWrapper
          centerOnInit
          centerZoomedOut
          initialScale={0.7}
          minScale={0.4}
          smooth
          limitToBounds={false}
        >
          <TransformComponent
            wrapperStyle={{ width: "100%", height: "100%" }}
            wrapperClass="cursor-grab active:cursor-grabbing"
            contentClass="select-none px-12 pt-12 pb-24"
          >
            <ResumeSheet />
          </TransformComponent>

          <ResumePreviewToolbar />
        </TransformWrapper>
      </div>
    </section>
  );
};
