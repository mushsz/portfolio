import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Mona_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const title = "Matheus — AI-Assisted Fullstack Developer";
const description =
  "AI-Assisted Fullstack Developer building modern web applications, SaaS products and AI-powered solutions.";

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
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  homeLocation: { "@type": "Place", name: `${profile.city}, ${profile.country}` },
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["React", "TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "LLM APIs", "RAG"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mona.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Scroll reveals start hidden; without JavaScript, show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="scale"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-canvas font-sans text-fg antialiased">
        <a
          href="#main"
          className="sr-only rounded-full bg-fg px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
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
