"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useDebouncedCallback } from "use-debounce";

import { updateResume } from "@/features/resume/actions/update-resume";

/** Tempo sem mudanças, em ms, antes de salvar. */
const AUTOSAVE_DELAY = 1000;

/**
 * Formulário do editor com salvamento automático: cada mudança reinicia a
 * espera, e só depois de `AUTOSAVE_DELAY` sem edições o currículo é salvo.
 */
export const useResumeForm = (resume: ResumeData) => {
  const methods = useForm<ResumeData>({ defaultValues: resume });

  const save = useDebouncedCallback(
    async () => {
      const result = await updateResume(methods.getValues());
      if ("error" in result) toast.error(result.error);
    },
    AUTOSAVE_DELAY,
    // Salva o que estiver pendente se a pessoa sair do editor antes do tempo.
    { flushOnExit: true },
  );

  useEffect(() => {
    // `watch` com callback só dispara em mudanças, não na montagem.
    const { unsubscribe } = methods.watch(() => save());
    return unsubscribe;
  }, [methods, save]);

  return { methods };
};
