# Matheus Krigger Brum — Portfolio

Personal site of a fullstack developer (web apps, AI features and custom automations), in Brazilian Portuguese. Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Lucide.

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
| `content/profile.ts` | Name, role, hero headline and intro, status line, bio, location, languages, e-mail, GitHub and LinkedIn |
| `content/projects.ts` | All projects, HOF Hub first: text, stack, links, screenshot (the first four with a screenshot also float in the hero) |
| `content/services.ts` | The "O que eu faço" cards and the line about working with AI |
| `content/experience.ts` | Experience entries (newest first) and education |
| `content/stack.ts` | Technologies, grouped |

- **Screenshots:** put the image (1600x900) in `public/work/` and point the project's `image` to it. Projects without one show their stack instead.
- **Project links:** a link with an empty `href` stays hidden until you fill it in.
- **Automations:** the third card in `content/services.ts` is generic on purpose — replace it with what was actually delivered.

## Environment (optional)

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL` — your domain, used by SEO tags and social previews. Detected automatically on Vercel and Netlify.

## Deploy

Push to GitHub and import the repository on [Vercel](https://vercel.com/new). No extra configuration is needed.
