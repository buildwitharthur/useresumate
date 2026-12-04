export type ResumeStatus = "draft" | "generated";

export type Resume = {
  id: string;
  title: string;
  status: ResumeStatus;
  updatedAt: Date;
};

// TODO: substituir pelo banco de dados (Drizzle) filtrando pelo usuário da sessão.
const mockResumes: Resume[] = [
  {
    id: "a1f3c9e2-0b1d-4c55-9a77-2e8f6d1b4c01",
    title: "Desenvolvedor Front-end",
    status: "generated",
    updatedAt: new Date("2026-12-02T14:20:00Z"),
  },
  {
    id: "b7d2e4a1-3c6f-4e88-8b12-9f0a5c3d7e02",
    title: "Engenheiro de Software Pleno",
    status: "draft",
    updatedAt: new Date("2026-11-28T09:05:00Z"),
  },
  {
    id: "c9e8b5f3-6a2d-4f11-b4c3-1d7e8a9f0b03",
    title: "Analista de Dados",
    status: "draft",
    updatedAt: new Date("2026-11-15T18:40:00Z"),
  },
];

export const getResumes = async (): Promise<Resume[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return mockResumes;
};
