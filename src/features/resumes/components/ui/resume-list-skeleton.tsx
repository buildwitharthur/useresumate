import { Skeleton } from "@/shared/components/ui/skeleton";

export const ResumeListSkeleton = () => {
  return (
    <ul
      aria-busy="true"
      aria-label="Carregando currículos"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 3 }, (_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
        <li key={index} className="overflow-hidden rounded-lg border bg-card">
          <Skeleton className="aspect-4/3 rounded-none border-b" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-3.5 w-2/3 rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
        </li>
      ))}
    </ul>
  );
};
