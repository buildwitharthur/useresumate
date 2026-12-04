import { SheetCourses } from "@/features/resume/components/ui/resume-sheet/sheet-courses";
import { SheetEducation } from "@/features/resume/components/ui/resume-sheet/sheet-education";
import { SheetExperiences } from "@/features/resume/components/ui/resume-sheet/sheet-experiences";
import { SheetSkills } from "@/features/resume/components/ui/resume-sheet/sheet-skills";
import { SheetSummary } from "@/features/resume/components/ui/resume-sheet/sheet-summary";
import { joinFilled } from "@/features/resume/utils/join-filled";
import { formatPhone } from "@/shared/utils/format-phone";

type DemoSheetProps = {
  data: ResumeData;
};

/**
 * Mesma folha do editor, montada com as seções reais do currículo. Só o
 * cabeçalho é próprio: o do editor usa <h1> e a landing já tem o dela.
 */
export const DemoSheet = ({ data }: DemoSheetProps) => {
  const { info } = data;
  const contacts = joinFilled([formatPhone(info.phone), info.email], " | ");

  return (
    <div className="min-h-[297mm] w-[210mm] bg-white px-[14mm] py-[12.5mm] font-[Arial,Helvetica,sans-serif] text-[10.5pt] leading-[1.4] text-neutral-800">
      <div className="min-h-[22mm] text-center">
        <p className="min-h-[1.25em] text-[22pt] font-bold leading-tight tracking-tight text-neutral-950">
          {info.fullName}
        </p>
        {info.headline && (
          <p className="mt-[0.7mm] text-[12pt] text-neutral-700">
            {info.headline}
          </p>
        )}
        {(info.address || contacts) && (
          <div className="mt-[2mm] text-neutral-600">
            {info.address && <p>{info.address}</p>}
            {contacts && <p>{contacts}</p>}
          </div>
        )}
      </div>

      <div className="mt-[5.6mm]">
        <SheetSummary summary={data.summary} />
        <SheetExperiences experiences={data.experiences} />
        <SheetEducation education={data.education} />
        <SheetCourses courses={data.courses} />
        <SheetSkills skills={data.skills} />
      </div>
    </div>
  );
};
