"use client";

import { House } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/shared/components/ui/button";

import { DeleteResumeButton } from "./delete-resume-button";
import { DownloadResumeButton } from "./download-resume-button";
import { DuplicateResumeButton } from "./duplicate-resume-button";

type ResumePreviewHeaderProps = {
  resumeId: string;
  title: string;
};

export const ResumePreviewHeader = ({
  resumeId,
  title,
}: ResumePreviewHeaderProps) => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background px-4">
      <nav aria-label="Caminho" className="min-w-0">
        <ol className="flex items-center gap-1.5 text-sm">
          <li>
            <Link
              href="/dashboard/resumes"
              aria-label="Meus currículos"
              className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
            >
              <House />
            </Link>
          </li>
          <li aria-hidden className="text-muted-foreground">
            /
          </li>
          <li aria-current="page" className="truncate font-medium">
            {title}
          </li>
        </ol>
      </nav>

      <div className="flex shrink-0 items-center gap-1">
        <DeleteResumeButton resumeId={resumeId} />
        <DuplicateResumeButton />
        <DownloadResumeButton />
      </div>
    </header>
  );
};
