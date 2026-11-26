---
name: website-storyboard-assets
description: 3-Layer Old MacDonald Had a School asset pipeline connecting DesignCraft Bibles and Storyboards, FigCraft/Stitch DESIGN.md specs, and the Next.js codebase via web-assets-manifest.json and npm run sync:assets.
---

# Website Storyboard & Asset Sync Pipeline

Use this skill whenever adding, replacing, auditing, or syncing brand, cast, scene, material, or icon assets for **Old MacDonald Had a School** (`old-macdonald-had-a-school`).

---

## 3-Layer Architecture

### Layer 1 — Canonical Master Assets (DesignCraft & Master Repository)
All visual artwork originates from verified character/location Bibles and lives in the canonical Master Website Asset Repository before entering the website repo:

- **Master Repository:** `/run/media/jesse/Speedy/magic-studio-assets/projects/omhas-website/`
  - `01-brand/` — Embroidered oak emblem masters (`512`, `128`, `48`, `44`, `32`)
  - `02-cast/cloth-badges/` — 16 circular embroidered cloth medallions (`01-old-macdonald-badge.webp`..`16-rusty-badge.webp`)
  - `02-cast/face-patches/` — 16 transparent head-and-shoulders face patches (canonical `sam.webp` = pig, `scout.webp` = dog, `old-macdonald.webp` = head/shoulders portrait)
  - `02-cast/full-body/` — 16 transparent full-body cutouts (`*-fullbody.webp`)
  - `03-scenes/` — Canonical diorama heroes (`home-open-circle-canon.png`, `oldmac-school.webp`)
  - `04-materials/` — Seamless dark indigo denim, inset cork tiles, ruled paper repeat, and the 16 exact Register 02 felt tiles
  - `05-icons/` — Approved individual grade & subject icons (never contact sheets or review folders)
- **DesignCraft Bibles, Asset Catalogs & Storyboards (`Track 02` Layered 1280×720 System):**
  - Follow the **Layered 1280×720 Winter Storyboard Editorial Design System** perfected in `storyboards/sing-the-cold-winter-away/track02-chubby-little-snowman/Track 02 - A Chubby Little Snowman.designcraft` (`intent: "web"`, `1280×720`, `CinemaSlate` `#10151D`, `GlassDark` `#0B111A` / `GlassCard` `#17202D` translucent rounded cards at ~`0.86–0.94` opacity with `0.75–0.85pt` `HearthAmber` `#E9AC4E` / `FrostBorder` `#2E3B4E` hairlines over atmospheric `ScrimBlack`-veiled diorama plates, paired with `Newsreader` Bold/Italic display headlines + `Inter` SemiBold/Regular UI copy, `.xml` sidecars, and clickable amber `BibleLink` cross-references).
  - Critique decks and pages against the `designer-skills` 4-dimension editorial rubric (Visual Hierarchy, Composition, Information Density, Typography).
  - **`Old MacDonald Asset Bible.designcraft`:** Consolidated master Bible (`/run/media/jesse/Speedy/magic-studio-assets/bibles/assets/Old MacDonald Asset Bible.designcraft`) unifying `Shared-Asset-Library/` (72 emblems, fasteners, surfaces, icons), `Farm School Instruments.designcraft`, character prop flat-lays, and all 87 `web-assets-manifest.json` slots — strictly isolated from `Studio 404 Assets.designcraft` per `D-46` and linked inside `projects/omhas-website/omhas-website.dcbook`.
  - Follow `moppet-character-bible-deck` for character master decks in `/run/media/jesse/Speedy/magic-studio-assets/bibles/children/` (linked via `Children-Bibles.dcbook`).
  - Follow `moppet-storyboard-deck` for `omhas-website-storyboard.designcraft` (`/` Open Circle, `/grade/[grade]` Working Wall, `/grade/[grade]/[slug]` Ruled Paper Lesson Sheet, `/songs` Denim Shelf, `/about` Red Thread Craft).
  - Use `main-vault-assets-index.csv` and `web-assets-manifest.csv` (`@Image` column) with native DesignCraft `data.merge` rather than duplicating binary files.
- **Print Worksheets Seed Separation (`D-34` — CRITICAL):**
  - `/run/media/jesse/Speedy/magic-studio-assets/projects/omhas-website/omhas-worksheets-examples.designcraft` preserves all printable classroom templates and lesson handouts (`public/worksheets/*.webp`, `ChatGPT Image Jul 28... (1..4).png`, `05-lesson-step-flow-reference.png`) explicitly marked **`PRINTABLE WORKSHEETS ONLY — NEVER WEB PAGE LAYOUTS`**.
  - Printable letter/PDF worksheet layouts MUST NEVER dictate web page layouts in Next.js or Google Stitch (and legacy non-worksheet scene heroes inside `public/worksheets/` are flagged separately in the deck's audit spread).

### Layer 2 — Design System & Layout Composition (`DESIGN.md`, FigCraft, Stitch)
Visual layout, contrast, typography, and component tokens flow from:
- `/home/jesse/main-vault/Creative/Design/DESIGN.md` (checked with `design-md` and critiqued against `designer-skills` editorial/grid rubrics)
- `/home/jesse/main-vault/Creative/Design/omhas-brand-library.figcraft` & `omhas-website-v1.figcraft`
- `figma-generate-library` and `figma-code-connect` for keeping design tokens and component mappings synchronized with React/Tailwind code.
- **Core Aesthetic Rules:**
  - Zero parchment; sunlit studio wall (`#F7F3EB`), crisp paper notes (`#FDFBF7`), dark indigo denim (`#183B63` / `#102846`), recessed oak-framed inset cork (`#B98856` / `#7E5634`).
  - Exact Register 02 cast hexes (zero hue drift, never sample portrait pixels).
  - *Our Circle Promise* expressed silently through calm focal points and open-circle composition.

### Layer 3 — Machine-Readable Bridge & Asset-to-Code Sync (`Next.js`)
The machine-readable bridge connects Layer 1 to `old-macdonald-had-a-school`:
- **Bridge Manifest:** `/run/media/jesse/Speedy/magic-studio-assets/projects/omhas-website/web-assets-manifest.json` (plus matching `.csv` for DesignCraft `data.merge`).
- **Sync Command:** `npm run sync:assets` (runs `scripts/sync-web-assets.mjs`, override manifest via `OMHAS_ASSETS_MANIFEST`):
  1. Copies all verified masters into `public/assets/<category>/...`.
  2. Keeps `public/characters/face-patch-transparent/{sam,scout,old-macdonald}.webp` synchronized with the fixed masters.
  3. Generates typed `lib/assets.ts` (`WEB_ASSETS`, `CAST_ASSETS`, `REGISTER_02_HEX`, `WebAssetSlot`, `getWebAsset`).
  4. Updates the managed `--web-asset-*` token block in `app/brand-assets.css` without breaking existing selectors.
- **CI Verification:** `npm run sync:assets:check` verifies every asset path referenced in `lib/assets.ts` exists on disk under `public/` (safe on Vercel CI where external drives are not mounted).
- **Runtime Verification:** After syncing and updating UI components, run `npm run typecheck && npm run lint` and verify live rendering via `next-dev-loop`.

---

## Studio Rules D-34, D-36, D-44, D-46 & D-47

- **D-34 — Print Worksheets vs. Web Layouts:** Printable classroom worksheet templates (`omhas-worksheets-examples.designcraft` — quizzes, infographics, activities, dashed step sheets) are for **PRINTABLE PDF / LETTER HANDOUTS ONLY** and MUST NEVER dictate Stitch or Next.js web layouts.
- **D-36 — Author Attribution Lock:** Credit Jesse Naiman strictly for Creative Direction, Visual Worlds, Video, Art & Web — never claim educator or classroom teaching credentials.
- **D-44 — Asset Generation Routing:**
  - **Still-Image Prompt Queues:** Route large still-image queues (turnarounds, expression/pose sheets, scenes, felt dioramas) to code / Hydrogen agents (`flash` + `image-generator`), not Google Flow.
  - **Video / FMV Clips Only:** Reserve `gflow` strictly for FMV animation clips after explicit Spill confirmation (`Q-n`).
- **D-46 & D-47 — Curated Kathy Reid-Naiman Songbook, Bucket Isolation & Attribution Guardrail:**
  - Curated songs and videos come directly from Kathy Reid-Naiman's official YouTube channel (`youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ`) via `data/curated-kathy-videos.json` (Release 1) and later `curriculum-api`, keeping the site calm and blog-like without UI bloat.
  - Songbook discovery prioritizes Kathy Reid-Naiman / Merriweather Records classroom staples whose traditional/seasonal titles overlap high-intent organic teacher and family search traffic.
  - **Legal Guardrail (D-47):** Credit **ONLY** Kathy Reid-Naiman / Merriweather Records in public copy, DesignCraft storyboards, metadata, and Stitch prompts — **NEVER** name-drop third-party commercial artists anywhere in public-facing text or prompts. Keep Children/Farm School Bibles strictly isolated from `Studio 404` general-cast documents (`D-46`).

---

## Mandatory Native Document Access & Layer/Area Naming Contract

1. **HARD BAN ON RAW ARCHIVE SCRAPING:** NEVER run `unzip -p *.designcraft document.json | jq`, NEVER extract `preview.png` via `unzip`, and NEVER write custom bash/Python/jq parsers to read or audit `.designcraft` internals.
2. **READ DOCS & CLI FIRST:** Check `/home/jesse/.local/share/doc/designcraft/README.md`, `designcraft-cli --help`, `designcraft-cli script --help`, `designcraft-cli commands [FILTER]`, `designcraft-cli describe <COMMAND>`, and `docs/control-protocol.md` / `docs/mcp.md` / `docs/agents.md`.
3. **NATIVE DOCUMENT ACCESS ONLY:** Use the `designcraft` MCP tools (`inspect_document`, `get_story`, `set_story_text`, `execute`, `batch`, `place_image`, `render_page`, `ui_inspect`, `ui_set`) or `designcraft-cli` (`app --port <PORT> --method engine.commands` / `document.inspect` / `engine.execute`, `script --connect <PORT>`, `thumbnail FILE OUT.png [SIZE]`, `validate-pdf`).
4. **PROPER LAYER, OBJECT & AREA NAMING (Adobe / InDesign Standard):**
   - Organize every document into explicitly named layers (`layer.new`, `layer.set`, `object.setLayer`, `layer.selectItems`) — e.g., `01-Backdrop`, `02-Chrome-Frames`, `03-Media`, `04-Copy`, `05-Annotations`.
   - Name every key frame/area with `object.rename` and attach deterministic Script Labels via `object.label {label, ids}` so any CLI/MCP command retrieves it directly with `object.findByLabel {label}` (plus `article.*` for semantic areas, `style.object.*` for reusable box chrome, `layout.parents.*` for master templates, `snippet.*` / `library.*` for reusable components, and `links.*` for asset tracking).

---

## Non-Negotiable Guardrails

1. Never edit or delete `data/omhas.db` or `data/search-vectors.db`.
2. Never place raw unverified `v2-review/` sheets or contact sheets into `public/assets/`.
3. Never hardcode unverified asset URLs or invented character hexes inside React components — import from `@/lib/assets` or consume CSS tokens from `app/brand-assets.css`.
4. Never use banned legacy terminology anywhere in code, alt text, filenames, or documentation.
