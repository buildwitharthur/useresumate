"use client";

import { ArrowRight } from "lucide-react";
import { FormProvider } from "react-hook-form";

import { useSignInForm } from "@/features/auth/sign-in/hooks/use-sign-in-form";
import type { SignInValues } from "@/features/auth/sign-in/schemas/sign-in-schema";
import { InputField } from "@/shared/components/fields/input-field";
import { Button } from "@/shared/components/ui/button";
import { GoogleSignInButton } from "./google-sign-in-button";

export const SignInForm = () => {
  const { methods, isSubmitting, onSubmit } = useSignInForm();

  return (
    <div className="grid gap-6">
      <GoogleSignInButton disabled={isSubmitting} />

      <div className="flex items-center gap-3 text-xs tracking-wide text-muted-foreground uppercase">
        <span aria-hidden className="h-px flex-1 bg-border" />
        ou continue com e-mail
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>

      <FormProvider {...methods}>
        <form noValidate onSubmit={onSubmit} className="grid gap-4">
          <InputField<SignInValues>
            name="email"
            label="E-mail"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            inputClassName="h-10 px-3"
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-10 w-full gap-2 font-medium"
          >
            {isSubmitting ? "Enviando link…" : "Enviar link de acesso"}
            {!isSubmitting && <ArrowRight aria-hidden className="size-4" />}
          </Button>
        </form>
      </FormProvider>
    </div>
  );
};
