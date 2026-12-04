import { Skeleton } from "@/shared/components/ui/skeleton";

/**
 * Esqueleto do editor: mesmo desenho de `ResumeContent` (formulário à
 * esquerda, prévia A4 à direita) para a troca não pular na tela.
 */
export const ResumeSkeleton = () => (
  <div aria-busy="true" className="flex h-dvh">
    <output className="sr-only">Carregando currículo</output>

    {/* Editor */}
    <div className="flex w-[max(20rem,24%)] shrink-0 flex-col border-r">
      <div className="flex h-16 shrink-0 items-center border-b px-6">
        <Skeleton className="h-8 w-28" />
      </div>

      <div className="flex-1 divide-y overflow-hidden px-6 *:py-6">
        <FormSectionSkeleton fields={4} />
        <div className="space-y-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      </div>
    </div>

    {/* Prévia */}
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background px-4">
        <div className="flex items-center gap-2">
          <Skeleton className="size-7" />
          <Skeleton className="h-4 w-28" />
        </div>
        <div className="flex items-center gap-1">
          <Skeleton className="size-7" />
          <Skeleton className="size-7" />
          <Skeleton className="size-7" />
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden bg-muted px-12 pt-12">
        <SheetSkeleton />
        <Skeleton className="absolute bottom-6 left-1/2 h-9 w-36 -translate-x-1/2 rounded-full bg-card" />
      </div>
    </div>
  </div>
);

const FormSectionSkeleton = ({ fields }: { fields: number }) => (
  <div className="space-y-5">
    <Skeleton className="h-5 w-40" />
    {Array.from({ length: fields }, (_, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
      <div key={index} className="space-y-2">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-8 w-full rounded-lg" />
      </div>
    ))}
  </div>
);

/** Folha A4 na escala inicial da prévia (0.7 de 210mm). */
const SheetSkeleton = () => (
  <div className="mx-auto aspect-210/297 w-full max-w-139 space-y-6 bg-card p-10 shadow-sm ring-1 ring-black/5">
    <div className="flex flex-col items-center gap-2">
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-3.5 w-1/3" />
      <Skeleton className="h-3 w-2/5" />
    </div>
    {[4, 6, 3].map((lines) => (
      <div key={lines} className="space-y-2">
        <Skeleton className="mx-auto mb-3 h-3.5 w-1/4" />
        {Array.from({ length: lines }, (_, index) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
            key={index}
            className={index === lines - 1 ? "h-2.5 w-3/5" : "h-2.5 w-full"}
          />
        ))}
      </div>
    ))}
  </div>
);
