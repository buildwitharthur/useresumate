/** Preço por currículo, em centavos, arredondado para baixo. */
export const getPricePerCredit = ({ price, credits }: Plan): number =>
  Math.floor(price / credits);
