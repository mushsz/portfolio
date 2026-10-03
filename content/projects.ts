export type ProjectLink = {
  label: string;
  // Links with an empty href stay hidden until you fill them in.
  href: string;
};

export type Project = {
  title: string;
  // Small caption above the title.
  label?: string;
  description: string;
  // Tags appear once you list the technologies.
  stack: string[];
  links: ProjectLink[];
  // A real screenshot (put the file in public/work/). Without one, a coded mockup is shown.
  image?: { src: string; alt: string };
  mockup: "market" | "landing";
};

export const featured = {
  title: "HOF Hub",
  href: "https://hofhub.app",
  description:
    "Management platform for facial aesthetics clinics. Finance, scheduling, patient records, inventory, WhatsApp conversations and AI agents in one product.",
  role: "AI-Assisted Fullstack Engineer at arcoHOF",
  contribution:
    "I build features end to end — React interfaces, Node.js APIs and PostgreSQL data models — with AI-assisted workflows.",
  stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "LLM APIs"],
  image: {
    src: "/work/hofhub-dashboard.webp",
    alt: "HOF Hub dashboard with monthly revenue, expenses, today's schedule and the monthly goal",
  },
};

export const projects: Project[] = [
  {
    title: "AI Market Analysis",
    label: "Client project",
    description: "A website that uses AI to analyze the financial market, built and sold to a client.",
    stack: [],
    links: [{ label: "Live Demo", href: "" }],
    mockup: "market",
  },
  {
    title: "InovaHosp Landing Page",
    label: "Client project",
    description: "Landing page for InovaHosp, a company that sells hospital equipment.",
    stack: [],
    links: [{ label: "Live Site", href: "" }],
    mockup: "landing",
  },
];
