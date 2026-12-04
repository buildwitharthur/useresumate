"use client";

import { Plus } from "lucide-react";
import { useFormStatus } from "react-dom";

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
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

import { createResume } from "../../actions/create-resume";
import { ResumeCard } from "./resume-card";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Criando…" : "Criar currículo"}
    </Button>
  );
};

export const AddResume = () => {
  return (
    <Dialog>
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
        <form action={createResume} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Novo currículo</DialogTitle>
            <DialogDescription>
              Dê um nome para identificar este currículo na sua lista.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-2">
            <Label htmlFor="resume-title">Nome</Label>
            <Input
              id="resume-title"
              name="title"
              placeholder="Ex.: Desenvolvedor Front-end"
              maxLength={80}
              required
            />
          </div>

          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancelar
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
