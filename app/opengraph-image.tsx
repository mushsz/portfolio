import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const headline = ["AI-ASSISTED", "FULLSTACK", "DEVELOPER."];
const footer = `${profile.name} · React / TypeScript / Python / Node.js / AI`;
const status = profile.status;

// Static font instances from Google Fonts (the image renderer can't use variable fonts).
async function loadFont(family: string, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`,
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((response) => response.arrayBuffer()) : null;
  } catch {
    return null; // falls back to the built-in font
  }
}

export default async function OpengraphImage() {
  const [display, body] = await Promise.all([
    loadFont("Mona+Sans:wdth,wght@125,800", `${headline.join("")}MATHEUS.`),
    loadFont("Mona+Sans:wght@500", `${footer}${status}`),
  ]);
  const fonts = [];
  if (display) fonts.push({ name: "Display", data: display, weight: 800 as const });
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
          padding: "64px 72px",
          background: "#0a0a0c",
          color: "#ededf0",
          fontFamily: "Body",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Display", fontSize: 26 }}>MATHEUS.</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#a0a0ab" }}>
            <span style={{ width: 10, height: 10, borderRadius: 10, background: "#5bd68f" }} />
            {status}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Display",
            fontSize: 100,
            lineHeight: 0.96,
            letterSpacing: "-0.02em",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ background: "#1f3a66", color: "#dce7ff", padding: "0 4px 0 10px", marginLeft: -10 }}>
              {headline[0]}
            </span>
            <span style={{ width: 6, height: 84, marginLeft: 12, background: "#8ab4ff" }} />
          </div>
          <span>{headline[1]}</span>
          <span>{headline[2]}</span>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#7e7e89" }}>{footer}</div>
      </div>
    ),
    { ...size, fonts },
  );
}
