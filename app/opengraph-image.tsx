import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const headline = "Desenvolvedor fullstack. Sistemas web, recursos com IA e automações personalizadas.";

// Static font instances from Google Fonts (the image renderer can't use variable fonts).
async function loadFont(weight: number, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Mona+Sans:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((response) => response.arrayBuffer()) : null;
  } catch {
    return null; // falls back to the built-in font
  }
}

export default async function OpengraphImage() {
  const [heading, body] = await Promise.all([
    loadFont(500, headline),
    loadFont(600, `${profile.name}${profile.status}`),
  ]);
  const fonts = [];
  if (heading) fonts.push({ name: "Heading", data: heading, weight: 500 as const });
  if (body) fonts.push({ name: "Body", data: body, weight: 600 as const });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafafa",
          color: "#14161a",
          fontFamily: "Body",
        }}
      >
        <div style={{ display: "flex", fontSize: 30 }}>{profile.name}</div>

        <div
          style={{
            display: "flex",
            fontFamily: "Heading",
            fontSize: 68,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: 960,
          }}
        >
          {headline}
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#6b7280" }}>{profile.status}</div>
      </div>
    ),
    { ...size, fonts },
  );
}
