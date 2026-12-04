import { Skeleton } from "@/shared/components/ui/skeleton";

/**
 * Carregamento padrão do app. Desenha a mesma moldura do dashboard (sidebar no
 * desktop, header no celular) para a troca pelo conteúdo não pular na tela.
 */
export const LoadingPage = () => (
  <div aria-busy="true" className="flex min-h-dvh flex-1">
    <output className="sr-only">Carregando</output>

    {/* Sidebar (desktop) */}
    <div className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r bg-sidebar md:flex">
      <div className="flex h-16 items-center px-5">
        <Skeleton className="h-8 w-28" />
      </div>
      <div className="grid gap-1 px-3 pt-2">
        <Skeleton className="h-9" />
        <Skeleton className="h-9 w-4/5" />
      </div>
      <div className="mt-auto flex flex-col gap-4 p-4">
        <Skeleton className="h-28 rounded-lg" />
        <div className="flex items-center gap-3 border-t pt-4">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="grid flex-1 gap-1.5">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      </div>
    </div>

    <div className="flex min-w-0 flex-1 flex-col">
      {/* Header (celular) */}
      <div className="border-b bg-sidebar md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <div className="flex gap-1 px-3 pb-2">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-32" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 md:px-10 md:py-10">
        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1 rounded-lg" />
          <Skeleton className="h-10 w-20 rounded-lg" />
          <Skeleton className="hidden h-10 w-32 rounded-lg sm:block" />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
            <CardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const CardSkeleton = () => (
  <div className="flex h-52 flex-col rounded-xl border bg-card p-6 shadow-[0_1px_2px_color-mix(in_oklch,var(--foreground)_5%,transparent)]">
    <div className="flex items-center gap-3">
      <Skeleton className="size-8 shrink-0 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
    <div className="mt-6 grid gap-2">
      <Skeleton className="h-3 w-32" />
      <Skeleton className="h-3 w-40" />
    </div>
    <Skeleton className="mt-auto h-3 w-24" />
  </div>
);
