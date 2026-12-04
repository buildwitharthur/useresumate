import type { ReactNode } from "react";

type SheetSectionProps = {
  title: string;
  /** Seção vazia não é renderizada: nada de título solto no currículo. */
  isEmpty: boolean;
  children: ReactNode;
};

export const SheetSection = ({
  title,
  isEmpty,
  children,
}: SheetSectionProps) => {
  if (isEmpty) return null;

  return (
    <section className="mt-[5.6mm] first:mt-0">
      <h2 className="mb-[2mm] border-b border-neutral-300 pb-[1.4mm] text-center text-[11pt] font-bold tracking-[0.08em] text-neutral-950 uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
};
