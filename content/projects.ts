export type ProjectLink = {
  label: string;
  // Links with an empty href stay hidden until you fill them in.
  href: string;
};

export type Project = {
  title: string;
  // Small caption next to the title.
  label?: string;
  description: string;
  links: ProjectLink[];
  // Put the file in public/work/. Use `caption` to say when the picture is an illustration, not the real screen.
  image?: { src: string; alt: string; caption?: string };
};

export const featured = {
  title: "HOF Hub",
  href: "https://hofhub.app",
  description:
    "Plataforma de gestão para clínicas de estética facial. Financeiro, agenda, prontuários, estoque, conversas no WhatsApp e agentes de IA em um só produto.",
  role: "Desenvolvedor Fullstack assistido por IA na arcoHOF",
  contribution:
    "Desenvolvo funcionalidades de ponta a ponta — interfaces em React, APIs em Node.js e modelos de dados em PostgreSQL — com fluxos de desenvolvimento assistidos por IA.",
  stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "APIs de LLM"],
  image: {
    src: "/work/hofhub-dashboard.webp",
    alt: "Painel do HOF Hub com faturamento mensal, despesas, agenda do dia e meta do mês",
  },
};

export const projects: Project[] = [
  {
    title: "Análise de mercado com IA",
    label: "Projeto para cliente",
    description: "Site que usa IA para analisar o mercado financeiro, desenvolvido e vendido a um cliente.",
    links: [{ label: "Ver demonstração", href: "" }],
    // Replace with a real screenshot when it turns up: same path, drop the caption.
    image: {
      src: "/work/analise-mercado-ilustracao.webp",
      alt: "Ilustração de um painel de análise do mercado financeiro que mostra só as três melhores oportunidades do momento, com gráficos de candles e o resumo da análise",
      caption: "Imagem ilustrativa, com dados fictícios. Não é a tela real do projeto.",
    },
  },
  {
    title: "Landing page da InovaHosp",
    label: "Projeto para cliente",
    description: "Landing page da InovaHosp, empresa que vende equipamentos hospitalares.",
    links: [{ label: "Ver site", href: "" }],
    image: {
      src: "/work/inovahosp-landing.webp",
      alt: "Primeira tela da landing page da InovaHosp, com o título \"Equipe sua unidade de saúde com um único orçamento\", botões de orçamento e WhatsApp e a ilustração de um monitor multiparamétrico",
    },
  },
];
