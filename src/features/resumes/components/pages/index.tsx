import { Suspense } from "react";

import { ResumeList } from "../ui/resume-list";
import { ResumeListSkeleton } from "../ui/resume-list-skeleton";

export const ResumesPage = () => {
  return (
    <main>
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Meus currículos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Edite, revise e baixe seus currículos.
        </p>
      </header>

      <Suspense fallback={<ResumeListSkeleton />}>
        <ResumeList />
      </Suspense>
    </main>
  );
};
