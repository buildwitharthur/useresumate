export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "É grátis?",
    answer:
      "Montar e visualizar o currículo é grátis, sem limite. Você paga só quando for baixar o PDF: cada versão nova usa 1 crédito, e os pacotes começam em R$ 9,90.",
  },
  {
    question: "Se eu editar depois, pago de novo para baixar?",
    answer:
      "Baixar de novo um PDF que você já gerou não custa nada. Se você editar o currículo e quiser o arquivo atualizado, essa nova versão usa 1 crédito.",
  },
  {
    question: "Por que existe só um modelo?",
    answer:
      "O layout que os sistemas de triagem leem melhor é simples: uma coluna, títulos conhecidos e texto sem enfeite. Mantivemos só esse modelo para você não ter que adivinhar qual funciona.",
  },
  {
    question: "O que é ATS?",
    answer:
      "É o software que muitas empresas usam para receber e filtrar candidaturas. Ele extrai o texto do seu currículo e separa em campos como nome, experiência e formação. Se o texto sai embaralhado, a candidatura pode ser mal avaliada ou nem aparecer na busca do recrutador.",
  },
  {
    question: "Posso usar o PDF em qualquer site de vagas?",
    answer:
      "Pode. O arquivo tem texto real, em uma coluna e com seções de nome conhecido. Dá para anexar em portais de vagas, no LinkedIn ou mandar por e-mail.",
  },
  {
    question: "Posso ter mais de um currículo?",
    answer:
      "Pode. Crie quantos quiser e duplique um currículo para adaptar a outra vaga. Você só paga quando baixar.",
  },
  {
    question: "Os créditos expiram?",
    answer: "Não. Eles ficam na sua conta até você usar.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Pix e cartão de crédito. O saldo entra na sua conta assim que o pagamento é confirmado.",
  },
  {
    question: "Posso pedir reembolso?",
    answer:
      "Pode. Créditos que você ainda não usou são reembolsados se você pedir em até 7 dias depois da compra.",
  },
  {
    question: "Meus dados ficam seguros?",
    answer:
      "Seus dados ficam na sua conta e só aparecem no currículo que você baixar. Você entra com o Google ou com um link enviado para o seu e-mail, sem criar senha.",
  },
];
