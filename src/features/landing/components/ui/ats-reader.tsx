"use client";

import { Geist_Mono } from "next/font/google";
import { type KeyboardEvent, useId, useRef, useState } from "react";

import { cn } from "@/shared/lib/cn";

const mono = Geist_Mono({ subsets: ["latin"], display: "swap" });

/** Símbolos que o parser não entende: destacados na saída. */
const JUNK = /([□●○]+)/;

const layouts = [
  {
    key: "two-columns",
    tab: "Modelo em duas colunas",
    caption:
      "Nome, cargo e contatos se misturam. Ícones e barras de nível viram símbolos sem sentido.",
    output: [
      "MARIANA COSTA CONTATO",
      "Analista de □ (11) 98765-4321",
      "Marketing Digital □ mariana@exemplo.com",
      "EXPERIÊNCIA HABILIDADES",
      "Analista de Marketing SEO ●●●●○",
      "Pleno 03/2021 Google Ads ●●●○○",
      "- Atual Agência Inglês ●●●○○",
      "Norte Gestão de campanhas",
      "no Google Ads e Meta",
    ],
  },
  {
    key: "resumate",
    tab: "Modelo do Resumate",
    caption:
      "Cada informação sai na ordem em que você escreveu, com os títulos que a triagem procura.",
    output: [
      "Mariana Costa",
      "Analista de Marketing Digital",
      "São Paulo, SP",
      "(11) 98765-4321 | mariana@exemplo.com",
      "",
      "HISTÓRICO PROFISSIONAL",
      "Analista de Marketing Pleno | 03/2021 - Atual",
      "Agência Norte",
      "• Gestão de campanhas no Google Ads e Meta Ads",
    ],
  },
] as const;

type LayoutKey = (typeof layouts)[number]["key"];

export const AtsReader = () => {
  const id = useId();
  const [active, setActive] = useState<LayoutKey>("two-columns");
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      (index + (event.key === "ArrowRight" ? 1 : -1) + layouts.length) %
      layouts.length;
    setActive(layouts[next].key);
    tabsRef.current[next]?.focus();
  };

  return (
    <section
      id="ats"
      aria-labelledby="ats-title"
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="max-w-2xl">
        <h2
          id="ats-title"
          className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Antes do recrutador, um sistema lê seu currículo
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          Em muitas empresas, um software de triagem (o ATS) extrai o texto do
          arquivo e organiza em campos antes de qualquer pessoa abrir. Quando o
          layout tem colunas, ícones ou barras de nível, esse texto pode sair
          embaralhado.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border bg-card p-4 sm:p-6">
        <div
          role="tablist"
          aria-label="Compare como cada modelo é lido"
          className="sk-well inline-grid w-full grid-cols-2 gap-1 rounded-xl p-1 sm:w-auto"
        >
          {layouts.map((layout, index) => {
            const selected = layout.key === active;
            return (
              <button
                key={layout.key}
                ref={(element) => {
                  tabsRef.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${layout.key}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${layout.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(layout.key)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "h-10 rounded-lg px-4 text-sm font-medium outline-none transition-[color,box-shadow] duration-200 focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "sk-raised text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {layout.tab}
              </button>
            );
          })}
        </div>

        {layouts.map((layout) => (
          <div
            key={layout.key}
            role="tabpanel"
            id={`${id}-panel-${layout.key}`}
            aria-labelledby={`${id}-tab-${layout.key}`}
            hidden={layout.key !== active}
            className="mt-6 grid gap-6 sm:grid-cols-[8rem_1fr] sm:items-start sm:gap-8"
          >
            <figure className="flex items-center gap-4 sm:flex-col sm:items-start">
              {layout.key === "two-columns" ? (
                <TwoColumnThumb />
              ) : (
                <SingleColumnThumb />
              )}
              <figcaption className="text-sm text-muted-foreground sm:hidden">
                {layout.caption}
              </figcaption>
            </figure>

            <div>
              <div className="overflow-hidden rounded-xl bg-[oklch(0.22_0.025_225)] text-[oklch(0.92_0.01_88)]">
                <p className="border-b border-white/10 px-4 py-2.5 text-xs text-white/55">
                  O que o sistema extrai
                </p>
                <pre
                  className={cn(
                    mono.className,
                    "px-4 py-4 text-[12.5px] leading-relaxed whitespace-pre-wrap",
                  )}
                >
                  {layout.output.map((line, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: linhas fixas
                    <span key={index} className="block min-h-[1lh]">
                      {line.split(JUNK).map((part, partIndex) =>
                        JUNK.test(part) ? (
                          <mark
                            // biome-ignore lint/suspicious/noArrayIndexKey: partes fixas
                            key={partIndex}
                            className="rounded-sm bg-[oklch(0.62_0.17_28/0.25)] px-0.5 text-[oklch(0.8_0.13_35)]"
                          >
                            {part}
                          </mark>
                        ) : (
                          part
                        ),
                      )}
                    </span>
                  ))}
                </pre>
              </div>
              <p className="mt-3 hidden text-sm text-muted-foreground sm:block">
                {layout.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/** Miniatura de um modelo "bonito": barra lateral, foto e níveis em bolinha. */
const TwoColumnThumb = () => (
  <div
    aria-hidden
    className="sk-paper grid aspect-[210/297] w-24 shrink-0 grid-cols-[38%_1fr] overflow-hidden rounded-[3px] bg-white sm:w-32"
  >
    <div className="space-y-1.5 bg-primary/85 p-2">
      <div className="mx-auto size-6 rounded-full bg-white/70" />
      <div className="h-1 rounded-full bg-white/60" />
      <div className="h-1 w-3/4 rounded-full bg-white/40" />
      <div className="pt-1.5" />
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={cn(
                "size-1 rounded-full",
                dot <= item ? "bg-white/80" : "bg-white/25",
              )}
            />
          ))}
        </div>
      ))}
    </div>
    <div className="space-y-1 p-2">
      <div className="h-1.5 w-4/5 rounded-full bg-neutral-800" />
      <div className="h-1 w-1/2 rounded-full bg-neutral-400" />
      <div className="pt-1" />
      {[90, 70, 85, 60, 80, 50, 75].map((width) => (
        <div
          key={width}
          className="h-0.5 rounded-full bg-neutral-300"
          style={{ width: `${width}%` }}
        />
      ))}
    </div>
  </div>
);

/** Miniatura do modelo do Resumate: uma coluna, títulos centrados. */
const SingleColumnThumb = () => (
  <div
    aria-hidden
    className="sk-paper aspect-[210/297] w-24 shrink-0 space-y-1 overflow-hidden rounded-[3px] bg-white p-2.5 sm:w-32"
  >
    <div className="mx-auto h-1.5 w-1/2 rounded-full bg-neutral-800" />
    <div className="mx-auto h-1 w-1/3 rounded-full bg-neutral-400" />
    {[0, 1, 2].map((section) => (
      <div key={section} className="space-y-1 pt-1.5">
        <div className="mx-auto h-0.5 w-1/4 rounded-full bg-neutral-700" />
        <div className="h-px bg-neutral-200" />
        {[95, 80, 90].map((width) => (
          <div
            key={width}
            className="h-0.5 rounded-full bg-neutral-300"
            style={{ width: `${width}%` }}
          />
        ))}
      </div>
    ))}
  </div>
);
