"use client";

import { FormProvider, useForm } from "react-hook-form";

import { Logo } from "@/shared/components/layouts/dashboard/logo";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/components/ui/resizable";

import { ResumeBasicInfos } from "./resume-basic-infos";
import { ResumePreview } from "./resume-preview";

type ResumeContentProps = {
  resume: null;
};

export const ResumeContent = ({ resume }: ResumeContentProps) => {
  const defaultValues: ResumeData = {
    info: { fullName: "", email: "", phone: "", headline: "", address: "" },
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
              <div className="flex-1 overflow-y-auto p-6">
                <ResumeBasicInfos />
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
