const reasons = [
  {
    title: "Você cuida só do conteúdo",
    text: "Fonte, margens e ordem das seções já vêm definidas. Seu tempo vai para descrever bem o que você fez.",
  },
  {
    title: "O recrutador acha tudo rápido",
    text: "As seções têm nomes conhecidos e aparecem na ordem que quem contrata espera ler.",
  },
  {
    title: "A triagem lê o texto inteiro",
    text: "Uma coluna, sem tabelas, ícones ou fotos. Nada se perde na extração.",
  },
];

export const SingleModel = () => (
  <section aria-labelledby="modelo-title" className="border-y bg-card/60">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-28">
      <div>
        <h2
          id="modelo-title"
          className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Por que existe um modelo só
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          Escolher entre dezenas de templates toma tempo, e os mais enfeitados
          costumam ser os que a triagem lê pior. Definimos um modelo e deixamos
          fixo.
        </p>
      </div>

      <ul className="divide-y border-y">
        {reasons.map(({ title, text }) => (
          <li key={title} className="py-6">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              {text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
