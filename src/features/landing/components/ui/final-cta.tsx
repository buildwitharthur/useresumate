import { CtaLink } from "./cta-link";

export const FinalCta = () => (
  <section
    id="cta-final"
    aria-labelledby="cta-final-title"
    className="border-t bg-card/60"
  >
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center sm:px-8 md:py-28">
      <h2
        id="cta-final-title"
        className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
      >
        Seu currículo pronto para passar nos filtros das vagas
      </h2>
      <p className="mt-4 text-lg text-pretty text-muted-foreground">
        Montar e visualizar é grátis. Você paga só para baixar.
      </p>
      <CtaLink className="mt-9 w-full sm:w-auto" />
    </div>
  </section>
);
