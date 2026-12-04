"use client";

import { type ComponentProps, useId } from "react";
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";

import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/lib/cn";

type InputFieldProps<T extends FieldValues> = Omit<
  ComponentProps<typeof Input>,
  "name" | "value" | "defaultValue" | "onChange" | "onBlur"
> & {
  name: FieldPath<T>;
  label: string;
  /** Classe do wrapper (label + input + erro). */
  className?: string;
  /** Classe aplicada direto no input. */
  inputClassName?: string;
  /** Máscara aplicada a cada digitação. Ex.: `formatPhone`. */
  format?: (value: string) => string;
};

export const InputField = <T extends FieldValues>({
  name,
  label,
  id,
  className,
  inputClassName,
  format,
  ...props
}: InputFieldProps<T>) => {
  const { control } = useFormContext<T>();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("grid gap-2", className)}>
          <Label htmlFor={inputId}>{label}</Label>
          <Input
            {...props}
            {...field}
            id={inputId}
            value={field.value ?? ""}
            onChange={(event) => {
              const { value } = event.target;
              field.onChange(format ? format(value) : value);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className={inputClassName}
          />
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
