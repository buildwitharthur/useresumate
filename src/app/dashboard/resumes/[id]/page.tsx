import type { Metadata } from "next";
import { Suspense } from "react";
import { ResumePage } from "@/features/resume/components/pages";

export const metadata: Metadata = {
  title: "Editar curriculo",
  description: "Edite e atualize seu curriculo profissional no Resumate.",
  robots: { index: false, follow: false },
};

type ResumeRouteProps = {
  params: Promise<{ id: string }>;
};

async function ResumeContent({ params }: ResumeRouteProps) {
  const { id } = await params;

  return <ResumePage resumeId={id} />;
}

export default function ResumeRoutePage({ params }: ResumeRouteProps) {
  return (
    <Suspense fallback={<div>Carregando curriculo...</div>}>
      <ResumeContent params={params} />
    </Suspense>
  );
}
