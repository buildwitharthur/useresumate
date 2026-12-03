import type { Metadata } from "next";
import { ResumesPage } from "@/features/resumes/components/pages";

export const metadata: Metadata = {
  title: "Meus curriculos",
  description: "Gerencie seus curriculos profissionais no Resumate.",
  robots: { index: false, follow: false },
};

export default ResumesPage;
