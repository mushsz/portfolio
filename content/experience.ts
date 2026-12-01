// Newest first. `company` is optional.
// Keep arcoHOF first: app/layout.tsx uses experience[0].company in the SEO data.
export const experience: {
  role: string;
  company?: string;
  period: string;
  highlights: string[];
}[] = [
  {
    role: "Desenvolvedor Fullstack assistido por IA",
    company: "arcoHOF",
    period: "2026 — atual",
    highlights: [
      "Desenvolvimento de funcionalidades de ponta a ponta no HOF Hub, SaaS de gestão para clínicas de estética facial: telas em React, APIs em Node.js e modelagem de dados em PostgreSQL.",
      "QA funcional da plataforma, com entregas por merge request revisado no GitLab e homologação em staging antes de cada publicação.",
    ],
  },
  {
    role: "Automação e sistemas sob medida",
    company: "Aureon Studio · empresa própria",
    period: "2026 — atual",
    highlights: [
      "Motor de prospecção serverless em Cloudflare Workers e D1, com fila persistente, integração OAuth com Gmail e Google Agenda e 68 testes automatizados.",
      "CotaTech, ferramenta de cotação para fornecedores que compara ofertas de mercado com compras públicas reais e gera o orçamento em PDF.",
    ],
  },
  {
    role: "Desenvolvedor Web",
    company: "Freelance",
    period: "Projetos avulsos",
    highlights: [
      "Plataforma de análise do mercado financeiro com IA, desenvolvida sob demanda e comercializada a um cliente.",
      "Landing page institucional da InovaHosp, fornecedora de equipamentos hospitalares.",
    ],
  },
];

// `school` is optional — add it when you want the institution to show.
export const education: { course: string; school?: string; status: string }[] = [
  { course: "Análise e Desenvolvimento de Sistemas", status: "Em andamento" },
  { course: "Java", status: "Em andamento" },
  { course: "Desenvolvimento Front-end", status: "Concluído" },
  { course: "Dados e IA", status: "Concluído" },
];
