"use client";

import { type ComponentProps, useId } from "react";
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";

import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { cn } from "@/shared/lib/cn";

type TextareaFieldProps<T extends FieldValues> = Omit<
  ComponentProps<typeof Textarea>,
  "name" | "value" | "defaultValue" | "onChange" | "onBlur"
> & {
  name: FieldPath<T>;
  label: string;
  /** Classe do wrapper (label + textarea + erro). */
  className?: string;
  /** Classe aplicada direto no textarea. */
  textareaClassName?: string;
};

export const TextareaField = <T extends FieldValues>({
  name,
  label,
  id,
  className,
  textareaClassName,
  maxLength,
  ...props
}: TextareaFieldProps<T>) => {
  const { control } = useFormContext<T>();
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("grid gap-2", className)}>
          <Label htmlFor={textareaId}>{label}</Label>
          <Textarea
            {...props}
            {...field}
            id={textareaId}
            maxLength={maxLength}
            value={field.value ?? ""}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className={textareaClassName}
          />
          {(error?.message || maxLength) && (
            <div className="flex gap-2 text-xs">
              {error?.message && (
                <p id={errorId} className="text-destructive">
                  {error.message}
                </p>
              )}
              {maxLength && (
                <p className="ml-auto text-muted-foreground tabular-nums">
                  {field.value?.length ?? 0}/{maxLength}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    />
  );
};
