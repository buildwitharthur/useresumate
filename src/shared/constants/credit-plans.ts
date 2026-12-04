export type Plan = {
  credits: number;
  /** Preço em centavos. */
  price: number;
  description: string;
  recommended?: boolean;
};

export const plans: Plan[] = [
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

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatPrice = (cents: number) => brl.format(cents / 100);

/** Preço por currículo, arredondado para baixo no centavo. */
export const pricePerCredit = ({ price, credits }: Plan) =>
  Math.floor(price / credits);

/** Menor valor que alguém paga para baixar o primeiro currículo. */
export const entryPrice = Math.min(...plans.map(({ price }) => price));
