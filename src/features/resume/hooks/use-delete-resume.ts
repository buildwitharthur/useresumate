"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteResume } from "@/features/resume/actions/delete-resume";

/** Exclui o currículo e volta para a lista. */
export const useDeleteResume = (resumeId: string) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteResume({ resumeId });
      if ("error" in result) {
        toast.error(result.error);
        return;
      }

      toast.success("Currículo excluído");
      router.replace("/dashboard/resumes");
    });
  };

  return { isPending, handleDelete };
};
