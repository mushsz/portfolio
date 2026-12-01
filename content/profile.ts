export const profile = {
  name: "Matheus Krigger Brum",
  shortName: "Matheus",
  role: "Desenvolvedor Fullstack",
  city: "Guaíba",
  country: "Brasil",
  languages: ["Português (nativo)", "Inglês (avançado)"],
  // Hero headline and the paragraph under it.
  headline: "Construo sistemas web de ponta a ponta.",
  intro:
    "Hoje desenvolvo o HOF Hub, SaaS de gestão para clínicas de estética, na arcoHOF. Também crio sistemas e automações pela Aureon Studio, minha empresa.",
  // Shown in the social preview image.
  status: "HOF Hub · arcoHOF",
  bio: [
    "Desenvolvedor fullstack com foco em produtos web e aplicações de IA. Atuo no desenvolvimento do HOF Hub, na arcoHOF, e em projetos de automação pela Aureon Studio, empresa própria.",
    "Utilizo IA como ferramenta de desenvolvimento, sempre com revisão de código, testes automatizados e validação em ambiente de homologação antes da produção.",
  ],
  email: "matheuskriggerbrum7@gmail.com",
  github: "https://github.com/mushsz",
  linkedin: "https://www.linkedin.com/in/matheus-krigger-brum/",
  // Public address of the site, used by SEO tags and social previews.
  // On Vercel and Netlify it is detected automatically; set NEXT_PUBLIC_SITE_URL to use a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : (process.env.NETLIFY && process.env.URL) || "http://localhost:3000"),
};
