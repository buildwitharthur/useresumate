import type { Metadata } from "next";
import { ResumePage } from "@/features/resume/components/pages";

export const metadata: Metadata = {
  title: "Editar currículo",
  description: "Edite e atualize seu currículo profissional no Resumate.",
  robots: { index: false, follow: false },
};

type ResumeRouteProps = {
  params: Promise<{ id: string }>;
};

// O loading.tsx desta pasta já envolve a página em Suspense.
export default async ({ params }: ResumeRouteProps) => {
  const { id } = await params;

  return <ResumePage resumeId={id} />;
};
