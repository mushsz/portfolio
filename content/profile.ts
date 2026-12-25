export const profile = {
  name: "Matheus Krigger Brum",
  shortName: "Matheus",
  role: "Desenvolvedor Fullstack",
  city: "Guaíba",
  country: "Brasil",
  languages: ["Português (nativo)", "Inglês (avançado)"],
  // Hero headline and the paragraph under it.
  headline: "Sistemas, automações e sites que tiram trabalho manual da sua empresa.",
  intro:
    "Trabalho no desenvolvimento do HOF Hub, sistema de gestão em produção na arcoHOF. Pela Aureon Studio, minha empresa, crio sistemas e automações sob medida.",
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
