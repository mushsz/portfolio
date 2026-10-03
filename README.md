# Matheus Krigger Brum — Portfolio

Personal site of an AI-assisted fullstack developer. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Motion and Lucide.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Edit the content

Everything that changes over time lives in `content/` — no component needs to be touched.

| File | What it holds |
| --- | --- |
| `content/profile.ts` | Name, role, status line, location, languages, e-mail, GitHub and LinkedIn |
| `content/projects.ts` | Featured product (HOF Hub) and the project cards: text, stack, links, screenshots |
| `content/experience.ts` | Experience entries (newest first) and education |
| `content/stack.ts` | Tech stack groups and the strip under the hero |
| `content/github.ts` | GitHub username, which live stats to show, featured repositories, the note under them |

- **Screenshots:** put the image in `public/work/` and set `image: { src: "/work/file.webp", alt: "…" }` on the project. Without one, a coded interface mockup is shown.
- **Project links:** a link with an empty `href` stays hidden until you fill it in.
- **GitHub section:** numbers come live from the GitHub API and refresh every hour. Nothing is hard-coded.

## “Ask my AI”

The chat answers from the same `content/` files through `app/api/assistant/route.ts`, streaming plain text. To use a real LLM, replace `localAnswer` in that route with a call to your provider (key in an environment variable, plus rate limiting); the chat UI already reads a text stream and needs no change.

## Environment (optional)

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL` — your domain, used by SEO tags and social previews. Detected automatically on Vercel.
- `GITHUB_TOKEN` — raises the GitHub API limit. Server-only.

## Deploy

Push to GitHub and import the repository on [Vercel](https://vercel.com/new). No extra configuration is needed.
