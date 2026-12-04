import { joinFilled } from "@/features/resume/utils/join-filled";
import { SheetSection } from "./sheet-section";

type SheetCoursesProps = {
  courses: ResumeCourse[];
};

export const SheetCourses = ({ courses }: SheetCoursesProps) => (
  <SheetSection title="Cursos e certificações" isEmpty={courses.length === 0}>
    <ul>
      {courses.map(({ name, institution, year }, index) => {
        const details = joinFilled([institution, year], ", ");

        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: ordem definida pelo formulário
          <li key={index}>
            <span className="font-bold text-neutral-950">{name}</span>
            {details && <span className="text-neutral-600"> - {details}</span>}
          </li>
        );
      })}
    </ul>
  </SheetSection>
);
