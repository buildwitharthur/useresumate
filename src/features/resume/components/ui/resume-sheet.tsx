"use client";

import { useWatch } from "react-hook-form";

/** Folha A4 que reflete os dados do formulário em tempo real. */
export const ResumeSheet = () => {
  const info = useWatch<ResumeData, "info">({ name: "info" });

  const contacts = [info.email, info.phone, info.address].filter(Boolean);

  return (
    <article
      aria-label="Currículo"
      className="mx-auto aspect-210/297 w-full max-w-148.75 rounded-sm bg-card p-10 shadow-sm ring-1 ring-border"
    >
      <header className="border-b pb-4">
        <h1 className="font-heading text-2xl font-semibold leading-tight">
          {info.fullName || (
            <span className="text-muted-foreground/60">Seu nome</span>
          )}
        </h1>
        {info.headline && (
          <p className="mt-1 text-sm text-primary">{info.headline}</p>
        )}
        {contacts.length > 0 && (
          <p className="mt-2 text-xs text-muted-foreground">
            {contacts.join(" · ")}
          </p>
        )}
      </header>
    </article>
  );
};
