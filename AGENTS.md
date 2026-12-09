# Old MacDonald Had a School — Website

## Role

This repository is the **Old MacDonald Had a School** teacher-resource website (Next.js 16 App Router, Tailwind CSS v4, MDX). No database, schema, migration, or API-connection work happens here — that lives in `jessenaiman/curriculum-api`.

## Workflow

- Feature and spec work happens on short-lived PR branches into `main`, reviewed by the coordinator.
- Task tracking, specs, decisions, and live board live exclusively in **Beads (`bd`)** + **Bead Me Up, Scotty** (`scotty --port 34111` -> `http://localhost:34111/p/old-macdonald-had-a-school`). Read [`.agents/skills/beads/SKILL.md`](.agents/skills/beads/SKILL.md) first. Ignore `.spill-archive/` and never use Spill.

## Visual Source of Truth

- Shared FigCraft design document: `main-vault/Creative/Design/omhas-website-v1.figcraft`
- `main-vault` DesignCraft Character Bibles
- Core aesthetic: zero parchment; inset cork section framing; physical paper notes and pinned cloth badges; *Our Circle Promise* as a silent design principle.

## Runtime Data (Read-Only)

- `data/omhas.db` and `data/search-vectors.db` are committed read-only SQLite databases (`better-sqlite3` with `readonly: true`); do not edit or delete them.

## Commands

- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — production Next.js build (requires `data/omhas.db`)
- `npm run dev` — local dev server (verify runtime changes with `.agents/skills/next-dev-loop`)

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
