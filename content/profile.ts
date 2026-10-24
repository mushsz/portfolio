export const profile = {
  name: "Matheus Krigger Brum",
  shortName: "Matheus",
  role: "Desenvolvedor Fullstack",
  city: "Guaíba",
  country: "Brasil",
  languages: ["Português (nativo)", "Inglês (avançado)"],
  // Shown in the hero and in the social preview image.
  status: "Desenvolvendo o HOF Hub na arcoHOF",
  bio: [
    "Sou desenvolvedor e aprendo entregando produtos reais.",
    "Meu foco hoje é desenvolvimento fullstack, aplicações com IA e fluxos modernos de engenharia de software.",
  ],
  email: "matheuskriggerbrum7@gmail.com",
  github: "https://github.com/mushsz",
  linkedin: "https://www.linkedin.com/in/matheus-krigger-brum/",
  // Public address of the site, used by SEO tags and social previews.
  // On Vercel it is detected automatically; set NEXT_PUBLIC_SITE_URL to use a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};
