# Harshit Mehta — Portfolio

A full-fledged personal portfolio website built with **React + Vite + Tailwind CSS v4**.

## Features

- Hero, About, Skills, Projects, Experience, and Contact sections
- Blog with individual post pages (React Router)
- Responsive dark theme with mobile navigation
- Static build output — hostable on any static host

## Prerequisites

- **Node.js 18+** and **npm** — to run and build the site.
- **Junie** ([jetbrains.com/junie](https://www.jetbrains.com/junie/)) — optional, but recommended if you want an AI agent to continue work on this repo. Set it up first:
  1. Install the **Junie** plugin from the JetBrains Marketplace (or use the Junie CLI per the official docs).
  2. Sign in with your JetBrains ID / AI service account.
  3. Open this project and start a task from Junie — it follows the guidelines in `.junie/` and the conventions documented below.

## Getting Started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Editing Content

All personal content lives in plain data files — no component edits needed:

- `src/data/content.js` — profile, about text, skills, projects, experience
- `src/data/posts.js` — blog posts (add a new object with a unique `slug`)

## Deployment

The build produces a static `dist/` folder. Options:

- **Netlify / Vercel**: connect the repo, build command `npm run build`, output `dist`.
  For client-side routing, add a rewrite of all paths to `/index.html`.
- **GitHub Pages**: push `dist/` (or use `gh-pages` / an Actions workflow). Note:
  BrowserRouter needs a 404 fallback to `index.html` on most static hosts.

A `public/_redirects` file with `/* /index.html 200` is included for Netlify.