"use client";

import { FileDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DEMO_RESUME } from "@/features/landing/constants/demo-resume";
import { cn } from "@/shared/lib/cn";

import { DemoSheet } from "./demo-sheet";

/** 210mm em pixels CSS (96dpi). */
const SHEET_WIDTH_PX = (210 * 96) / 25.4;

const [firstExperience] = DEMO_RESUME.experiences;
const [firstEducation] = DEMO_RESUME.education;

/** Campos digitados em sequência. `speed` é o intervalo entre letras, em ms. */
const steps = [
  { label: "Nome completo", text: DEMO_RESUME.info.fullName, speed: 70 },
  { label: "Título profissional", text: DEMO_RESUME.info.headline, speed: 40 },
  { label: "Resumo", text: DEMO_RESUME.summary, speed: 11 },
  { label: "Cargo", text: firstExperience.role, speed: 28 },
  { label: "Curso", text: firstEducation.course, speed: 32 },
  { label: "Habilidades", text: DEMO_RESUME.skills.join(", "), speed: 20 },
];

const PAUSE_BETWEEN_STEPS = 550;

/**
 * Demonstração do produto: um campo é digitado e a folha A4 reflete cada
 * letra, como no editor. Começa quando entra na tela e para no fim.
 */
export const HeroDemo = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const [{ step, chars }, setProgress] = useState({ step: 0, chars: 0 });

  const done = step >= steps.length;

  // A folha tem largura fixa em mm; escala para caber no quadro.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / SHEET_WIDTH_PX);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // No celular a demo fica abaixo da dobra: só começa quando aparece.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress({ step: steps.length, chars: 0 });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || done) return;

    const current = steps[step];
    const finished = chars >= current.text.length;
    const timeout = window.setTimeout(
      () =>
        setProgress(
          finished ? { step: step + 1, chars: 0 } : { step, chars: chars + 1 },
        ),
      finished ? PAUSE_BETWEEN_STEPS : current.speed,
    );

    return () => window.clearTimeout(timeout);
  }, [started, done, step, chars]);

  const typed = (index: number) => {
    if (step > index) return steps[index].text;
    if (step === index) return steps[index].text.slice(0, chars);
    return "";
  };

  const data: ResumeData = {
    id: DEMO_RESUME.id,
    title: DEMO_RESUME.title,
    info: {
      ...DEMO_RESUME.info,
      fullName: typed(0),
      headline: typed(1),
      address: step > 1 ? DEMO_RESUME.info.address : "",
      phone: step > 1 ? DEMO_RESUME.info.phone : "",
      email: step > 1 ? DEMO_RESUME.info.email : "",
    },
    summary: typed(2),
    experiences:
      step > 3
        ? DEMO_RESUME.experiences
        : step === 3
          ? [{ ...firstExperience, role: typed(3), activities: "" }]
          : [],
    education:
      step > 4
        ? DEMO_RESUME.education
        : step === 4
          ? [{ ...firstEducation, course: typed(4), status: "" }]
          : [],
    courses: [],
    skills: typed(5).split(", ").filter(Boolean),
  };

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Demonstração: o currículo se monta na folha enquanto os campos são preenchidos"
      className="relative mx-auto w-full max-w-[25rem] md:mr-0 md:max-w-[29rem]"
    >
      {/* Pilha de folhas */}
      <div
        aria-hidden
        className="sk-paper absolute inset-0 translate-x-2 translate-y-3 rotate-[2.2deg] rounded-[3px] bg-white/90"
      />
      <div
        aria-hidden
        className="sk-paper absolute inset-0 -translate-x-1.5 translate-y-1.5 -rotate-[1.4deg] rounded-[3px] bg-white"
      />

      <div
        ref={frameRef}
        className="sk-paper relative aspect-[210/297] overflow-hidden rounded-[3px] bg-white"
      >
        <div
          className={cn(
            "absolute top-0 left-0 origin-top-left transition-opacity duration-300",
            scale === null && "opacity-0",
          )}
          style={{ transform: `scale(${scale ?? 1})` }}
        >
          <DemoSheet data={data} />
        </div>
      </div>

      <FieldCard
        label={done ? null : steps[step].label}
        value={done ? "" : typed(step)}
      />
    </div>
  );
};

type FieldCardProps = {
  /** `null` quando a demo terminou. */
  label: string | null;
  value: string;
};

/** Campo flutuante que mostra o que está sendo digitado. */
const FieldCard = ({ label, value }: FieldCardProps) => (
  <div className="sk-raised absolute inset-x-3 -bottom-7 rounded-xl p-3 md:inset-x-auto md:-left-12 md:bottom-14 md:w-72">
    {label === null ? (
      <div className="flex items-center gap-3 py-0.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
          <FileDown className="size-4" />
        </span>
        <span>
          <span className="block text-sm font-medium">Currículo pronto</span>
          <span className="block text-xs text-muted-foreground">
            Pronto para baixar em PDF
          </span>
        </span>
      </div>
    ) : (
      <>
        <span className="block px-0.5 text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <span className="sk-well mt-1.5 flex h-9 items-center justify-end overflow-hidden rounded-lg px-3 text-sm">
          {/* Texto longo encosta à direita: o fim (onde está o cursor) fica visível. */}
          <span className="mr-auto flex shrink-0 items-center whitespace-nowrap">
            <span>{value}</span>
            <span className="ml-px inline-block h-4 w-px animate-caret-blink bg-foreground" />
          </span>
        </span>
      </>
    )}
  </div>
);
