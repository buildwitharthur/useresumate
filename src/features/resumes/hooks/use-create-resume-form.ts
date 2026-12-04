"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { createResume } from "@/features/resumes/actions/create-resume";
import {
  type CreateResumeValues,
  createResumeSchema,
} from "@/features/resumes/schemas/create-resume-schema";

/**
 * Estado do formulário e do dialog de novo currículo. Ao criar, limpa o form,
 * fecha o dialog e abre o editor.
 */
export const useCreateResumeForm = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const methods = useForm<CreateResumeValues>({
    defaultValues: { title: "" },
    resolver: zodResolver(createResumeSchema),
  });

  const handleCreate = async (values: CreateResumeValues) => {
    const result = await createResume(values);
    if ("error" in result) {
      toast.error(result.error);
      return;
    }

    methods.reset();
    setOpen(false);
    router.replace(`/dashboard/resumes/${result.id}`);
  };

  return {
    methods,
    open,
    setOpen,
    isSubmitting: methods.formState.isSubmitting,
    onSubmit: methods.handleSubmit(handleCreate),
  };
};
