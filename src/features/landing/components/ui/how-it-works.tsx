const steps = [
  {
    title: "Preencha suas informações",
    text: "Contato, experiências, formação, cursos e habilidades, um bloco de cada vez.",
  },
  {
    title: "Veja o currículo se montar",
    text: "Cada campo aparece na folha na mesma hora. O PDF sai igual ao que você vê.",
  },
  {
    title: "Baixe em PDF",
    text: "Escolha um pacote de créditos, pague com Pix ou cartão e baixe o arquivo pronto para enviar.",
  },
];

export const HowItWorks = () => (
  <section
    id="como-funciona"
    aria-labelledby="como-funciona-title"
    className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
  >
    <h2
      id="como-funciona-title"
      className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
    >
      Do zero ao PDF em três passos
    </h2>

    <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
      {steps.map(({ title, text }, index) => (
        <li
          key={title}
          className="relative grid grid-cols-[3rem_1fr] gap-x-4 md:block"
        >
          <span
            aria-hidden
            className="font-heading text-5xl leading-none font-semibold text-primary/25 md:text-6xl"
          >
            {index + 1}
          </span>
          <div className="md:mt-5 md:border-t md:pt-5">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);
