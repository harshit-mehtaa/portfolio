# Harshit Mehta — Portfolio

Personal portfolio of [Harshit Mehta](https://github.com/harshit-mehtaa) — Senior Systems Software Engineer.

Three pillars of work are showcased:

1. **Software Engineering** — production-grade case studies + open-source contributions
2. **AI Expertise** — agentic development pipelines and AI-powered tooling
3. **Immersive Visualization** — AI-generated walkthroughs and 4K raytraced renders

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Content: MDX + frontmatter in `src/content/`
- GitHub repo feed: GitHub REST API, cached 1h (`src/app/projects/page.tsx`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Add content

- Case studies: `src/content/projects/<slug>.mdx`
- AI write-ups: `src/content/ai/<slug>.mdx`
- Walkthroughs: `src/content/walkthroughs/<slug>.mdx` (set `videoUrl` in frontmatter to embed a YouTube walkthrough)
- Blog posts: `src/content/blog/<slug>.mdx`

## Deploy

Push to `main` → Vercel auto-deploys (free tier, `*.vercel.app`). Custom domain later via CNAME.
