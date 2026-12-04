"use client";

import { Plus } from "lucide-react";
import { FormProvider } from "react-hook-form";

import { useCreateResumeForm } from "@/features/resumes/hooks/use-create-resume-form";
import type { CreateResumeValues } from "@/features/resumes/schemas/create-resume-schema";
import { InputField } from "@/shared/components/fields/input-field";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";

import { ResumeCard } from "./resume-card";

export const AddResume = () => {
  const { methods, open, setOpen, isSubmitting, onSubmit } =
    useCreateResumeForm();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <ResumeCard
            title="Novo currículo"
            description="Comece dando um nome"
            icon={Plus}
          />
        }
      />

      <DialogContent>
        <FormProvider {...methods}>
          <form noValidate onSubmit={onSubmit} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Novo currículo</DialogTitle>
              <DialogDescription>
                Dê um nome para identificar este currículo na sua lista.
              </DialogDescription>
            </DialogHeader>

            <InputField<CreateResumeValues>
              name="title"
              label="Nome"
              placeholder="Ex.: Desenvolvedor Front-end"
              maxLength={80}
              autoComplete="off"
            />

            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancelar
              </DialogClose>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Criando…" : "Criar currículo"}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
};
