<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Luxonz folder structure

Same layout as our Lumivara and Kosmiqua websites, adapted to the App Router.

- Keep only routes in `src/app/`: `src/app/<route>/page.tsx`, using lowercase kebab-case route names. Every folder with a `page.tsx` becomes a URL, so do not add a `pages/` folder here.
- Place components in `src/components/<feature>/` (`home/`, `layout/`, `product/`) and small shared pieces in `src/components/ui/`. Place hooks in `src/hooks/`.
- Store page content in `src/content/<page>/` (for example, `home/`) and site configuration in `src/config/`.
- Keep shared constants in `src/constants/` and utilities in `src/lib/`.
- Group static assets by type under `public/fonts/`, `public/images/<group>/` and `public/videos/`. Add folders as features need them.
