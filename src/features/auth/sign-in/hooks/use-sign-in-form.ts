"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { signInWithMagicLink } from "@/features/auth/sign-in/actions/sign-in-with-magic-link";
import {
  type SignInValues,
  signInSchema,
} from "@/features/auth/sign-in/schemas/sign-in-schema";

/** Estado do formulário de login e envio do link mágico. */
export const useSignInForm = () => {
  const methods = useForm<SignInValues>({
    defaultValues: { email: "" },
    resolver: zodResolver(signInSchema),
  });

  const handleMagicLink = async (values: SignInValues) => {
    const result = await signInWithMagicLink(values);
    if (result?.error) {
      toast.error(result.error);
    }
  };

  return {
    methods,
    isSubmitting: methods.formState.isSubmitting,
    onSubmit: methods.handleSubmit(handleMagicLink),
  };
};
