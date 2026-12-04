"use client";

import { FormProvider, useForm } from "react-hook-form";

import { Logo } from "@/shared/components/layouts/dashboard/logo";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/components/ui/resizable";
import { ResumePreview } from "../resume-preview";
import { ResumeCourses } from "./courses";
import { ResumeEducation } from "./education";
import { ResumeExperiences } from "./experiences";
import { ResumeBasicInfos } from "./resume-basic-infos";
import { ResumeSkills } from "./resume-skills";
import { ResumeSummary } from "./resume-summary";

type ResumeContentProps = {
  resume: null;
};

export const ResumeContent = ({ resume }: ResumeContentProps) => {
  const defaultValues: ResumeData = {
    info: {
      fullName: "",
      email: "",
      phone: "",
      headline: "",
      address: "",
      linkedin: "",
      portfolio: "",
    },
    summary: "",
    experiences: [],
    education: [],
    courses: [],
    skills: [],
  };

  const methods = useForm<ResumeData>({ defaultValues });

  return (
    <FormProvider {...methods}>
      {/* O Group aplica `height: 100%` inline, então a altura vem deste wrapper */}
      <div className="h-dvh">
        <ResizablePanelGroup orientation="horizontal">
          {/* Editor */}
          <ResizablePanel defaultSize="20%" minSize="320px">
            <section aria-label="Editor" className="flex h-full flex-col">
              <header className="flex h-16 shrink-0 items-center border-b px-6">
                <Logo />
              </header>
              {/* Mesma ordem das seções na folha */}
              <div className="flex-1 divide-y overflow-y-auto px-6 *:py-6">
                <ResumeBasicInfos />
                <ResumeSummary />
                <ResumeExperiences />
                <ResumeEducation />
                <ResumeCourses />
                <ResumeSkills />
              </div>
            </section>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize="55%" minSize="30%">
            <ResumePreview />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </FormProvider>
  );
};
