import { joinFilled } from "@/features/resume/utils/join-filled";
import { SheetSection } from "./sheet-section";

type SheetEducationProps = {
  education: ResumeEducation[];
};

export const SheetEducation = ({ education }: SheetEducationProps) => (
  <SheetSection title="Formação acadêmica" isEmpty={education.length === 0}>
    <div className="space-y-[2.8mm]">
      {education.map(({ institution, degree, course, status }, index) => {
        const title = joinFilled([institution, degree], " | ");

        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: ordem definida pelo formulário
          <div key={index}>
            {title && <h3 className="font-bold text-neutral-950">{title}</h3>}
            {course && <p>{course}</p>}
            {status && <p className="text-neutral-600">Status: {status}</p>}
          </div>
        );
      })}
    </div>
  </SheetSection>
);
