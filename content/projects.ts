export type ProjectLink = {
  label: string;
  // Links with an empty href stay hidden until you fill them in.
  href: string;
};

export type Project = {
  title: string;
  // Small line under the title: who it was for and where it stands.
  label: string;
  description: string;
  stack?: string[];
  links: ProjectLink[];
  // Put the file in public/work/ (1600x900). Use `caption` to say when the picture is an illustration.
  // Projects without an image show their stack in the frame instead.
  image?: { src: string; alt: string; caption?: string };
};

// The first projects with an image also float in the hero showcase, in this order (first = front).
export const projects: Project[] = [
  {
    title: "HOF Hub",
    label: "arcoHOF · em produção",
    description:
      "Plataforma SaaS de gestão para clínicas de estética facial: financeiro, agenda, prontuário eletrônico, estoque, atendimento por WhatsApp e agentes de IA.",
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "APIs de LLM"],
    links: [{ label: "hofhub.app", href: "https://hofhub.app" }],
    image: {
      src: "/work/hofhub-dashboard.webp",
      alt: "Painel do HOF Hub com faturamento mensal, despesas, agenda do dia e meta do mês",
    },
  },
  {
    title: "CotaTech",
    label: "Aureon Studio",
    description:
      "Ferramenta de cotação para fornecedores: busca ofertas, compara com compras públicas reais do Compras.gov.br, calcula margem, impostos e frete e gera o orçamento em PDF e texto de WhatsApp.",
    stack: ["Node.js", "Dados abertos do governo", "SerpAPI", "Geração de PDF"],
    links: [],
    image: {
      src: "/work/cotatech-orcamento.webp",
      alt: "Tela de orçamento da CotaTech: itens com fornecedor, quantidade, custo, margem e preço, e os painéis de documento e cliente",
      caption: "Tela real, rodando local com dados fictícios.",
    },
  },
  {
    title: "Motor de prospecção",
    label: "Aureon Studio · em testes",
    description:
      "Sistema serverless de prospecção comercial: encadeia 9 etapas numa fila persistente com retentativas, integra Gmail e Google Agenda por OAuth e aplica uma lista de exclusão antes de cada envio. 68 testes automatizados e deploy pelo GitHub Actions.",
    stack: ["Cloudflare Workers", "D1 (SQLite)", "JavaScript", "OAuth do Google", "Vitest", "GitHub Actions"],
    links: [],
    // Real panel running locally against a throwaway database with fictitious companies.
    image: {
      src: "/work/motor-prospeccao.webp",
      alt: "Tela Empresas do painel do Motor de prospecção: empresas ordenadas pela pontuação, com cidade, segmento, site e etapa do funil",
      caption: "Tela real do painel, rodando local com empresas fictícias.",
    },
  },
  {
    title: "InovaHosp",
    label: "Projeto para cliente · landing page",
    description:
      "Landing page institucional de uma fornecedora de equipamentos hospitalares, com pedido de orçamento e contato por WhatsApp.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Ver site", href: "" }],
    image: {
      src: "/work/inovahosp-landing.webp",
      alt: "Primeira tela da landing page da InovaHosp, com o título \"Equipe sua unidade de saúde com um único orçamento\", botões de orçamento e WhatsApp e a ilustração de um monitor multiparamétrico",
    },
  },
  {
    title: "Pensou?",
    label: "Aureon Studio · diagnóstico no ar",
    description:
      "Diagnóstico online por etapas que mostra à empresa quanto ela tem em orçamentos sem resposta. Guarda o contato, indica quem parou no meio e leva a conversa para o WhatsApp.",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare", "D1 (SQLite)"],
    links: [{ label: "Fazer o diagnóstico", href: "https://pensou.hyveapp.com.br" }],
    image: {
      src: "/work/pensou-diagnostico.webp",
      alt: "Primeira tela do diagnóstico do Pensou?, sobre orçamentos sem resposta",
    },
  },
  {
    title: "LifeOS",
    label: "Projeto autoral · em desenvolvimento",
    description:
      "Plataforma pessoal instalável (PWA) que junta finanças, agenda, hábitos, treinos, estudos e metas, com um assistente de IA que só grava depois de confirmar. 28 tabelas e 120 testes automatizados, incluindo ponta a ponta com Playwright.",
    stack: ["React 19", "Vite", "Express 5", "Zod", "Prisma", "PostgreSQL", "Playwright"],
    links: [],
    // Real app, demo account (fictitious data), sidebar cropped out.
    image: {
      src: "/work/lifeos-dinheiro.webp",
      alt: "Tela Dinheiro do LifeOS: saldo atual e projetado, gráfico da projeção até janeiro, receitas e despesas do mês e o resultado",
      caption: "Tela real da conta de demonstração, com dados fictícios.",
    },
  },
  {
    title: "Análise de mercado com IA",
    label: "Projeto para cliente · vendido",
    description: "Plataforma web que aplica IA à análise do mercado financeiro, desenvolvida sob demanda e comercializada a um cliente.",
    links: [{ label: "Ver demonstração", href: "" }],
    // Replace with a real screenshot when it turns up: same path, drop the caption.
    image: {
      src: "/work/analise-mercado-ilustracao.webp",
      alt: "Ilustração de um painel de análise do mercado financeiro que mostra só as três melhores oportunidades do momento, com gráficos de candles e o resumo da análise",
      caption: "Imagem ilustrativa, com dados fictícios. Não é a tela real do projeto.",
    },
  },
];
