import { FileText } from "lucide-react";

import { TextareaField } from "@/shared/components/fields/textarea-field";

import { SectionTitle } from "./section-title";

/** Cerca de 5 a 6 linhas na folha: o suficiente para um parágrafo objetivo. */
const SUMMARY_MAX_LENGTH = 600;

export const ResumeSummary = () => {
  return (
    <section aria-labelledby="summary-title">
      <SectionTitle id="summary-title" title="Resumo" icon={FileText} />

      <TextareaField<ResumeData>
        name="summary"
        label="Resumo profissional"
        placeholder="Ex.: Desenvolvedora front-end com 5 anos de experiência em React e TypeScript, focada em acessibilidade e performance. Busco atuar em produtos de grande escala."
        className="mt-4"
        textareaClassName="min-h-32"
        maxLength={SUMMARY_MAX_LENGTH}
      />
    </section>
  );
};
