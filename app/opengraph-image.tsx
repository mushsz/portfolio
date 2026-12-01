import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static font instances from Google Fonts (the image renderer can't use variable fonts).
async function loadFont(weight: number, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((response) => response.arrayBuffer()) : null;
  } catch {
    return null; // falls back to the built-in font
  }
}

export default async function OpengraphImage() {
  const [heading, body] = await Promise.all([
    loadFont(600, profile.headline),
    loadFont(500, `${profile.name}${profile.role}${profile.status}`),
  ]);
  const fonts = [];
  if (heading) fonts.push({ name: "Heading", data: heading, weight: 600 as const });
  if (body) fonts.push({ name: "Body", data: body, weight: 500 as const });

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
          background: "#f3f1ec",
          color: "#121316",
          fontFamily: "Body",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", fontSize: 30 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 22, color: "#55575e" }}>{profile.role}</div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Heading",
            fontSize: 88,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            maxWidth: 900,
          }}
        >
          {profile.headline}
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#55575e" }}>{profile.status}</div>
      </div>
    ),
    { ...size, fonts },
  );
}
