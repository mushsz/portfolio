import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Desenvolvedor fullstack em Guaíba, RS. Desenvolvimento do HOF Hub na arcoHOF e automação de processos pela Aureon Studio.";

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
  themeColor: "#f3f1ec",
  colorScheme: "light dark",
};

// Runs before the first paint: light by default; a saved "dark" from the toggle wins.
const themeScript = `var t="light";try{var s=localStorage.getItem("theme");if(s==="dark")t=s}catch(e){}document.documentElement.dataset.theme=t`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  homeLocation: { "@type": "Place", name: `${profile.city}, ${profile.country}` },
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "APIs de LLM", "Automação de processos"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The theme script sets data-theme on <html> before React hydrates, hence suppressHydrationWarning.
    <html lang="pt-BR" data-scroll-behavior="smooth" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas font-sans text-fg antialiased">
        <a
          href="#main"
          className="sr-only rounded bg-fg px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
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
