// Newest first. `company` is optional; `current` shows the green dot.
export const experience: {
  role: string;
  company?: string;
  period: string;
  current?: boolean;
  description: string;
}[] = [
  {
    role: "Desenvolvedor Fullstack assistido por IA",
    company: "arcoHOF",
    period: "2026 — Atual",
    current: true,
    description:
      "Desenvolvo e aprimoro o HOF Hub, plataforma de gestão para clínicas de estética facial, com tecnologias web modernas e fluxos de desenvolvimento assistidos por IA.",
  },
  {
    role: "Desenvolvedor Web",
    period: "Freelance",
    description:
      "Desenvolvi e vendi um site que analisa o mercado financeiro com IA e uma landing page para a InovaHosp, empresa que vende equipamentos hospitalares.",
  },
];

// `school` is optional — add it when you want the institution to show.
export const education: { course: string; school?: string; status: string }[] = [
  { course: "Análise e Desenvolvimento de Sistemas", status: "Em andamento" },
  { course: "Java", status: "Em andamento" },
  { course: "Desenvolvimento Front-end", status: "Concluído" },
  { course: "Dados e IA", status: "Concluído" },
];
