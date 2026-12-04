import type { ResumeStatus } from "@/features/resumes/data-access/get-resumes";

const labels: Record<ResumeStatus, string> = {
  draft: "Rascunho",
  generated: "Gerado",
};

type ResumeStatusBadgeProps = {
  status: ResumeStatus;
};

export const ResumeStatusBadge = ({ status }: ResumeStatusBadgeProps) => {
  return (
    <span
      className={
        status === "generated"
          ? "shrink-0 rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground"
          : "shrink-0 rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
      }
    >
      {labels[status]}
    </span>
  );
};
