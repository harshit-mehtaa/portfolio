# Project Guidelines — Harshit Mehta Portfolio

## Stack

- React 18 + Vite + Tailwind CSS v4 (via `@tailwindcss/vite`), React Router for pages.
- No additional UI libraries — keep the dependency surface minimal.

## Design system

- Editorial identity: ink/paper palette with a single accent, defined as CSS
  variables in `src/index.css` (`--bg`, `--panel`, `--line`, `--fg`, `--muted`,
  `--accent`, `--accent-rgb`) plus `@theme inline` tokens.
- Both light and dark themes must work; never hardcode colors in components —
  use the theme tokens/classes (`bg-ink`, `text-muted`, `acid`, `btn`, `tag`,
  `kicker`, `fig`, `walk`).
- Generative artwork (canvas/SVG) must read theme tokens at runtime so it
  adapts when the theme changes.

## Content

- Personal content belongs in data files (`src/data/`), not inline in
  components where practical.
- Keep the editorial voice: numbered section kickers (`01 / ...`), figure
  captions (`Fig. 0N / ...`), story-driven project write-ups with expandable
  `<details>` walkthroughs.

## Conventions

- Accessibility first: `aria-label`s on canvas/SVG art, `prefers-reduced-motion`
  respected, semantic HTML.
- Verify with `npm run build` before considering a change done; smoke-test the
  dev server for routing and theme switching.