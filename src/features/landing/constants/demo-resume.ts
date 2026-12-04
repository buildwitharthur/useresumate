/** Currículo fictício usado na demonstração do hero e na seção do ATS. */
export const DEMO_RESUME: ResumeData = {
  id: "demo",
  title: "Currículo de Marketing",
  info: {
    fullName: "Mariana Costa",
    headline: "Analista de Marketing Digital",
    email: "mariana@exemplo.com",
    phone: "11987654321",
    address: "São Paulo, SP",
    linkedin: "",
    portfolio: "",
  },
  summary:
    "Analista de marketing com 5 anos de experiência em mídia paga, SEO e conteúdo para e-commerce. Planejo campanhas do briefing ao relatório e uso dados de conversão para decidir onde investir a verba.",
  experiences: [
    {
      role: "Analista de Marketing Pleno",
      company: "Agência Norte",
      startDate: "03/2021",
      endDate: "",
      current: true,
      description: "",
      activities:
        "Gestão de campanhas no Google Ads e Meta Ads para 12 clientes de varejo\nReduzi o custo por aquisição em 23% revisando segmentação e criativos",
    },
    {
      role: "Assistente de Marketing",
      company: "Loja Aurora",
      startDate: "02/2019",
      endDate: "02/2021",
      current: false,
      description: "",
      activities:
        "Produção de conteúdo para blog e redes sociais\nRelatórios semanais de tráfego no Google Analytics",
    },
  ],
  education: [
    {
      institution: "Faculdade Horizonte",
      degree: "Bacharelado",
      course: "Publicidade e Propaganda",
      status: "Concluído em 2019",
    },
  ],
  courses: [],
  skills: [
    "Google Ads",
    "Meta Ads",
    "SEO",
    "Google Analytics",
    "Inglês avançado",
  ],
};
