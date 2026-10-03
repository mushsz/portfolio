// Newest first. `company` is optional.
export const experience: {
  role: string;
  company?: string;
  period: string;
  description: string;
}[] = [
  {
    role: "AI-Assisted Fullstack Engineer",
    company: "arcoHOF",
    period: "2026 — Present",
    description:
      "Building and improving HOF Hub, a management platform for facial aesthetics clinics, using modern web technologies and AI-assisted development workflows.",
  },
  {
    role: "Web Developer",
    period: "Freelance",
    description:
      "Built and sold a website that analyzes the financial market with AI, and a landing page for InovaHosp, a company that sells hospital equipment.",
  },
];

// `school` is optional — add it when you want the institution to show.
export const education: { course: string; school?: string; status: string }[] = [
  { course: "Systems Analysis and Development", status: "In progress" },
  { course: "Java", status: "In progress" },
  { course: "Front-end Development", status: "Completed" },
  { course: "Data & AI", status: "Completed" },
];
