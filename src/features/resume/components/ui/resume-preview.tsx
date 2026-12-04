import type { ReactNode } from "react";

import { ResumePreviewHeader } from "./resume-preview-header";
import { ResumePreviewToolbar } from "./resume-preview-toolbar";

type ResumePreviewProps = {
  children?: ReactNode;
};

/** Área da prévia: header de ações e uma folha A4 centralizada sobre fundo neutro. */
export const ResumePreview = ({ children }: ResumePreviewProps) => {
  return (
    <section aria-label="Prévia do currículo" className="flex h-full flex-col">
      <ResumePreviewHeader />

      <div className="relative min-h-0 flex-1">
        {/* pb-24 deixa espaço para a toolbar flutuante não cobrir a folha */}
        <div className="h-full overflow-y-auto bg-muted px-8 pt-8 pb-24">
          <div className="mx-auto aspect-210/297 w-full max-w-148.75 rounded-sm bg-card shadow-sm ring-1 ring-border">
            {children}
          </div>
        </div>

        <ResumePreviewToolbar />
      </div>
    </section>
  );
};
