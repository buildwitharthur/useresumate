import { SheetSection } from "./sheet-section";

type SheetSummaryProps = {
  summary: string;
};

export const SheetSummary = ({ summary }: SheetSummaryProps) => (
  <SheetSection title="Resumo" isEmpty={!summary}>
    <p className="indent-[11mm] text-justify">{summary}</p>
  </SheetSection>
);
