import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { featured, projects } from "@/content/projects";
import { stack } from "@/content/stack";

// Local answers built from the same content the page shows, so they never drift from it.

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

// Order breaks ties: when a question matches two topics equally, the first one wins.
const topics: { keywords: string[]; answer: () => string }[] = [
  {
    keywords: ["different", "unique", "stand out", "special", "diferente"],
    answer: () =>
      "It shows how he works, not just what he knows: AI used as an engineering tool, with architecture, review and validation kept under human control. Everything on it is real — a live product, client work and no invented numbers.",
  },
  {
    keywords: ["workflow", "process", "approach", "method", "how does he", "how he", "fluxo", "processo"],
    answer: () =>
      "Four steps: understand the problem, architect the solution, build with AI-assisted development, then validate with tests, review and deployment. AI speeds up implementation, debugging and documentation; architecture, code quality and technical decisions stay with him.",
  },
  {
    keywords: ["tech", "stack", "language", "framework", "tool", "skill", "react", "python", "node", "tecnologia"],
    answer: () => stack.map((group) => `${group.category}: ${list(group.items)}.`).join(" "),
  },
  {
    keywords: ["experience", "background", "job", "company", "career", "where does he work", "works at", "experiência", "empresa"],
    answer: () =>
      experience
        .map((item) => {
          const where = item.company ? ` at ${item.company}` : "";
          return `${item.period}: ${item.role}${where} — ${lowerFirst(item.description)}`;
        })
        .join(" "),
  },
  {
    keywords: ["education", "study", "studies", "degree", "course", "college", "university", "formação", "faculdade", "curso"],
    answer: () =>
      `${list(education.map((item) => `${item.course} (${item.status.toLowerCase()})`))}.`,
  },
  {
    keywords: ["project", "work", "built", "hof", "portfolio", "product", "client", "projeto"],
    answer: () =>
      `His featured product is ${featured.title} (${new URL(featured.href).host}). ${featured.description} His role: ${featured.role}. Other projects: ${list(projects.map((project) => `${project.title} (${lowerFirst(project.description).replace(/\.$/, "")})`))}.`,
  },
  {
    keywords: ["contact", "hire", "email", "e-mail", "reach", "available", "opportunit", "linkedin", "contato"],
    answer: () =>
      `Reach him at ${profile.email} or on LinkedIn — both linked in the Contact section. Right now: ${profile.status}.`,
  },
  {
    keywords: ["about", "who", "where", "based", "location", "live", "brazil", "english", "speak", "inglês"],
    answer: () =>
      `${profile.name} is an ${profile.role} based in ${profile.city}, ${profile.country}. Languages: ${list(profile.languages)}.`,
  },
];

const fallback =
  "I can answer questions about Matheus's stack, projects, experience, workflow and how to reach him. Try one of the suggestions.";

export function localAnswer(question: string) {
  const text = question.toLowerCase();
  let best = { score: 0, answer: fallback };
  for (const topic of topics) {
    const score = topic.keywords.filter((keyword) => text.includes(keyword)).length;
    if (score > best.score) best = { score, answer: topic.answer() };
  }
  return best.answer;
}
