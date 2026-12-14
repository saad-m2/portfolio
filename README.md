# Saad Iqbal Malick — Portfolio

Personal developer portfolio showcasing AI/ML systems, full-stack web applications, desktop software, hackathon awards, work experience, and academic background at Saarland University.

## Highlights

- **Editorial dark & light themes** — Obsidian dark mode (`#09090B`) with warm amber accent (`#E2A857`) and an architectural paper light theme toggle.
- **Interactive case studies** — Click any project card or archive row to open a slide-over engineering breakdown (Challenge → Architecture → Highlights → Stack).
- **Command Palette & Mini Shell** — Press `Ctrl+K` (`⌘K`) for instant search & navigation, or `~` for an interactive developer terminal (`help`, `whoami`, `projects`, `skills`, `contact`).
- **Single-file content management** — Update all projects, experience, skills, and links directly in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local Development

Requires Node.js 20+ and `pnpm` (or `npm`).

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production Build

```bash
pnpm build
pnpm preview
```

The static output in `dist/` is ready to deploy to GitHub Pages, Vercel, or Netlify whenever you decide to make the repository public.
