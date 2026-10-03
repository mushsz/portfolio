export const profile = {
  name: "Matheus Krigger Brum",
  shortName: "Matheus",
  role: "AI-Assisted Fullstack Developer",
  city: "Guaíba",
  country: "Brazil",
  languages: ["Portuguese (native)", "English (advanced)"],
  // Shown in the hero, the contact section and the social preview image.
  // When you start looking for a role, change it to "Available for opportunities".
  status: "Working on HOF Hub at arcoHOF",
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
