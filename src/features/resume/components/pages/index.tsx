import { Suspense } from "react";

type ResumePageProps = {
  resumeId: string;
};

export const ResumePage = ({ resumeId }: ResumePageProps) => {
  return <main>ResumePage: {resumeId}</main>;
};
