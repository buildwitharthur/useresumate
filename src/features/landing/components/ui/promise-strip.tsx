import { CalendarX, FileDown, ScanText, Timer } from "lucide-react";

const promises = [
  {
    icon: ScanText,
    title: "Lido por sistemas de recrutamento",
    text: "Uma coluna, texto real e títulos que a triagem reconhece.",
  },
  {
    icon: Timer,
    title: "Pronto em minutos",
    text: "Você preenche os campos e a folha se monta sozinha.",
  },
  {
    icon: FileDown,
    title: "PDF para enviar",
    text: "Abre do mesmo jeito no celular e no computador.",
  },
  {
    icon: CalendarX,
    title: "Sem mensalidade",
    text: "Você paga por download, quando precisar.",
  },
];

export const PromiseStrip = () => (
  <section aria-label="Garantias" className="border-y bg-card/60">
    <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-7 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
      {promises.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3.5">
          <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
