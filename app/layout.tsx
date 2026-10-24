import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--font-mona" });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Desenvolvedor fullstack em Guaíba, RS. Aplicações web, recursos com IA e automações personalizadas.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e11" },
  ],
  colorScheme: "light dark",
};

// Runs before the first paint: the saved choice wins, otherwise the system preference.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  homeLocation: { "@type": "Place", name: `${profile.city}, ${profile.country}` },
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "APIs de LLM", "Automações personalizadas"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The theme script sets data-theme on <html> before React hydrates, hence suppressHydrationWarning.
    <html lang="pt-BR" data-scroll-behavior="smooth" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas font-sans text-fg antialiased">
        <a
          href="#main"
          className="sr-only rounded-lg bg-fg px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
