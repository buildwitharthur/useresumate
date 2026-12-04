/** Pacotes de créditos à venda, do menor para o maior. */
export const PLANS: Plan[] = [
  {
    credits: 1,
    price: 990,
    description: "Para enviar um currículo hoje.",
  },
  {
    credits: 3,
    price: 1990,
    description: "Para ajustar o currículo a cada vaga.",
    recommended: true,
  },
  {
    credits: 10,
    price: 3990,
    description: "Para quem está se candidatando todo dia.",
  },
];

/** Menor valor, em centavos, que alguém paga para baixar o primeiro currículo. */
export const ENTRY_PRICE = Math.min(...PLANS.map(({ price }) => price));
