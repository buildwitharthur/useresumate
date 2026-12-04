type ResumeExperience = {
  role: string;
  company: string;
  /** Formato MM/AAAA. */
  startDate: string;
  /** Formato MM/AAAA. Ignorado quando `current` é true. */
  endDate: string;
  current: boolean;
  description: string;
  /** Uma atividade/entrega por linha. */
  activities: string;
};

type ResumeEducation = {
  institution: string;
  /** Graduação, pós-graduação, MBA, mestrado, doutorado… */
  degree: string;
  course: string;
  /** Ex.: "Concluído em 2020" ou "Em andamento, previsão de conclusão em 2026". */
  status: string;
};

type ResumeCourse = {
  name: string;
  institution: string;
  year: string;
};

type ResumeData = {
  id: string;
  /** Nome do currículo no app (não aparece na folha). */
  title: string;
  info: {
    fullName: string;
    email: string;
    phone: string;
    headline: string;
    address: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  courses: ResumeCourse[];
  /** Habilidades e conhecimentos, ex.: ["React", "Inglês avançado"]. */
  skills: string[];
};

/** Rascunho ou já gerado em PDF; vem do enum `resume_status` do banco. */
type ResumeStatus =
  typeof import("@/shared/db/schema").resumeStatus.enumValues[number];
