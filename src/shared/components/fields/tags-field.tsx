"use client";

import { X } from "lucide-react";
import { type KeyboardEvent, useId, useState } from "react";
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/lib/cn";

/** Compara sem diferenciar maiúsculas, para não repetir "React" e "react". */
const hasTag = (tags: string[], value: string): boolean =>
  tags.some((tag) => tag.toLowerCase() === value.toLowerCase());

type TagsFieldProps<T extends FieldValues> = {
  /** Campo do formulário com um `string[]`. */
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  id?: string;
  /** Classe do wrapper (label + input + badges + erro). */
  className?: string;
};

/**
 * Input de tags: vírgula ou Enter transformam o texto em badge;
 * Backspace com o input vazio remove a última.
 */
export const TagsField = <T extends FieldValues>({
  name,
  label,
  placeholder,
  id,
  className,
}: TagsFieldProps<T>) => {
  const { control } = useFormContext<T>();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const [draft, setDraft] = useState("");

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => {
        const tags: string[] = field.value ?? [];

        const addTags = (values: string[]) => {
          const next = [...tags];

          for (const value of values.map((value) => value.trim())) {
            if (value && !hasTag(next, value)) next.push(value);
          }

          if (next.length > tags.length) field.onChange(next);
        };

        const removeTag = (tag: string) =>
          field.onChange(tags.filter((current) => current !== tag));

        // Tudo antes da última vírgula vira tag; o resto continua no input.
        const handleChange = (value: string) => {
          const parts = value.split(",");
          const rest = parts.pop() ?? "";

          addTags(parts);
          setDraft(rest);
        };

        const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
          if (event.key === "Enter") {
            event.preventDefault();
            addTags([draft]);
            setDraft("");
          }

          if (event.key === "Backspace" && draft === "" && tags.length > 0) {
            removeTag(tags[tags.length - 1]);
          }
        };

        const handleBlur = () => {
          addTags([draft]);
          setDraft("");
          field.onBlur();
        };

        return (
          <div className={cn("grid gap-2", className)}>
            <Label htmlFor={inputId}>{label}</Label>
            <Input
              ref={field.ref}
              id={inputId}
              value={draft}
              placeholder={placeholder}
              onChange={(event) => handleChange(event.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
            />

            {tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Badge className="h-6 pr-1">
                      {tag}
                      <button
                        type="button"
                        aria-label={`Remover ${tag}`}
                        onClick={() => removeTag(tag)}
                        className="rounded-full p-0.5 outline-none hover:bg-primary-foreground/20 focus-visible:ring-2 focus-visible:ring-primary-foreground/50"
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  </li>
                ))}
              </ul>
            )}

            {error?.message && (
              <p id={errorId} className="text-xs text-destructive">
                {error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};
