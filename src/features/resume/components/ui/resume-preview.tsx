import { ResumePreviewHeader } from "./resume-preview-header";
import { ResumePreviewToolbar } from "./resume-preview-toolbar";
import { ResumeSheet } from "./resume-sheet";

/** Área da prévia: header de ações, folha A4 e toolbar flutuante. */
export const ResumePreview = () => {
  return (
    <section aria-label="Prévia do currículo" className="flex h-full flex-col">
      <ResumePreviewHeader />

      <div className="relative min-h-0 flex-1">
        {/* pb-24 deixa espaço para a toolbar flutuante não cobrir a folha */}
        <div className="h-full overflow-y-auto bg-muted px-8 pt-8 pb-24">
          <ResumeSheet />
        </div>

        <ResumePreviewToolbar />
      </div>
    </section>
  );
};
