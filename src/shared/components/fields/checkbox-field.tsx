"use client";

import { useId } from "react";
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";

import { Checkbox } from "@/shared/components/ui/checkbox";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/lib/cn";

type CheckboxFieldProps<T extends FieldValues> = {
  name: FieldPath<T>;
  label: string;
  id?: string;
  disabled?: boolean;
  /** Classe do wrapper (checkbox + label + erro). */
  className?: string;
};

export const CheckboxField = <T extends FieldValues>({
  name,
  label,
  id,
  disabled,
  className,
}: CheckboxFieldProps<T>) => {
  const { control } = useFormContext<T>();
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const errorId = `${checkboxId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("grid gap-2", className)}>
          <div className="flex items-center gap-2">
            <Checkbox
              id={checkboxId}
              ref={field.ref}
              name={field.name}
              checked={!!field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
              disabled={disabled}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
            />
            <Label htmlFor={checkboxId} className="font-normal">
              {label}
            </Label>
          </div>
          {error?.message && (
            <p id={errorId} className="text-xs text-destructive">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};
