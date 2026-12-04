import { ResumeContent } from "@/features/resume/components/ui/resume-content";

type ResumePageProps = {
  resumeId: string;
};

export const ResumePage = ({ resumeId }: ResumePageProps) => {
  return (
    <main>
      <ResumeContent resume={null} />
    </main>
  );
};
