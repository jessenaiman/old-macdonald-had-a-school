---
version: alpha
name: Old MacDonald Had a School — Classroom Board v1
description: Tactile early-years teacher-resource design system grounded in stitched felt tabs, dark indigo denim shelves, recessed inset cork pinboards, crisp classroom paper notes, and exact Register 02 cast tokens — zero parchment, zero hue drift, silent Circle Promise.
colors:
  primary: "#183B63"
  secondary: "#23593F"
  studio-wall: "#F7F3EB"
  studio-wall-warm: "#EFE9DC"
  paper-note: "#FDFBF7"
  paper-ruled-line: "#DCE3EC"
  denim-indigo-deep: "#102846"
  chalkboard-green: "#1E3A2F"
  midnight-studio: "#0D2045"
  cork-inset-base: "#B98856"
  cork-frame-wood: "#7E5634"
  wood-ledge: "#A8743E"
  sticky-yellow: "#F6DF87"
  tape-blue: "#3B6FA0"
  thread-red: "#C93E2F"
  ink-primary: "#17202A"
  ink-secondary: "#475464"
  ink-on-dark: "#F8F5EE"
  ink-chalk-gold: "#F2C76E"
  cta-barn: "#A63429"
  cast-old-macdonald: "#B87A4A"
  cast-miss-puddles: "#F6AF32"
  cast-mr-rusty: "#3589C4"
  cast-miss-hayley: "#D95C86"
  cast-mr-sam: "#2A9A9A"
  cast-mr-maisy: "#C45D62"
  cast-mr-puddles: "#5367B5"
  cast-miss-maisy: "#6B9A7A"
  cast-maisy-learner: "#E8C8A0"
  cast-penny-learner: "#F9CB7A"
  cast-rusty-learner: "#72AAD2"
  cast-whiskers-learner: "#E695B0"
  cast-sam-learner: "#6CB1B1"
  cast-hopper-learner: "#E66C71"
  cast-puddles-learner: "#8F9CCF"
  cast-scout-learner: "#8DCAA8"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.02em
  h1:
    fontFamily: Fraunces
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.015em
  h2:
    fontFamily: Fraunces
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: -0.01em
  h3:
    fontFamily: Fraunces
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.28
  body-lg:
    fontFamily: Nunito
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Nunito
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Nunito
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Nunito
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.04em
  hand-note:
    fontFamily: Caveat
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  xxl: 56px
components:
  page-canvas:
    backgroundColor: "{colors.studio-wall}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
  wall-band:
    backgroundColor: "{colors.studio-wall-warm}"
    textColor: "{colors.ink-primary}"
    padding: "{spacing.xl}"
  paper-note-card:
    backgroundColor: "{colors.paper-note}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  paper-note-meta:
    backgroundColor: "{colors.paper-note}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label-sm}"
  paper-ruled-rule:
    backgroundColor: "{colors.paper-ruled-line}"
    height: 1px
  grade-tab-label-plate:
    backgroundColor: "{colors.paper-note}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  denim-welcome-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  denim-song-shelf:
    backgroundColor: "{colors.denim-indigo-deep}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  wood-shelf-ledge:
    backgroundColor: "{colors.wood-ledge}"
    height: 18px
    rounded: "{rounded.xs}"
  inset-cork-frame:
    backgroundColor: "{colors.cork-frame-wood}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm}"
  inset-cork-surface:
    backgroundColor: "{colors.cork-inset-base}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  chalkboard-rail:
    backgroundColor: "{colors.chalkboard-green}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  chalkboard-highlight:
    backgroundColor: "{colors.chalkboard-green}"
    textColor: "{colors.ink-chalk-gold}"
    typography: "{typography.hand-note}"
  midnight-studio-banner:
    backgroundColor: "{colors.midnight-studio}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  sticky-look-for:
    backgroundColor: "{colors.sticky-yellow}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.hand-note}"
    rounded: "{rounded.xs}"
    padding: "{spacing.md}"
  blue-tape-strip:
    backgroundColor: "{colors.tape-blue}"
    width: 64px
    height: 16px
    rounded: "{rounded.xs}"
  red-thread-divider:
    backgroundColor: "{colors.thread-red}"
    height: 3px
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-youtube:
    backgroundColor: "{colors.cta-barn}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-denim:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  grade-tab-daycare:
    backgroundColor: "{colors.cast-miss-puddles}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  grade-tab-preschool:
    backgroundColor: "{colors.cast-miss-maisy}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  grade-tab-kindergarten:
    backgroundColor: "{colors.cast-old-macdonald}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  grade-tab-grade-one:
    backgroundColor: "{colors.cast-miss-hayley}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  grade-tab-grade-two:
    backgroundColor: "{colors.cast-mr-maisy}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  cast-patch-circle:
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-square:
    rounded: "{rounded.sm}"
    size: 56px
  cast-patch-rectangle:
    rounded: "{rounded.md}"
    width: 128px
    height: 56px
  cast-patch-old-macdonald:
    backgroundColor: "{colors.cast-old-macdonald}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-miss-puddles:
    backgroundColor: "{colors.cast-miss-puddles}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-mr-rusty:
    backgroundColor: "{colors.cast-mr-rusty}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-miss-hayley:
    backgroundColor: "{colors.cast-miss-hayley}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-mr-sam:
    backgroundColor: "{colors.cast-mr-sam}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-mr-maisy:
    backgroundColor: "{colors.cast-mr-maisy}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-mr-puddles:
    backgroundColor: "{colors.cast-mr-puddles}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-miss-maisy:
    backgroundColor: "{colors.cast-miss-maisy}"
    rounded: "{rounded.full}"
    size: 56px
  cast-patch-maisy-learner:
    backgroundColor: "{colors.cast-maisy-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-penny-learner:
    backgroundColor: "{colors.cast-penny-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-rusty-learner:
    backgroundColor: "{colors.cast-rusty-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-whiskers-learner:
    backgroundColor: "{colors.cast-whiskers-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-sam-learner:
    backgroundColor: "{colors.cast-sam-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-hopper-learner:
    backgroundColor: "{colors.cast-hopper-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-puddles-learner:
    backgroundColor: "{colors.cast-puddles-learner}"
    rounded: "{rounded.full}"
    size: 44px
  cast-patch-scout-learner:
    backgroundColor: "{colors.cast-scout-learner}"
    rounded: "{rounded.full}"
    size: 44px
---

# Design System: Old MacDonald Had a School — Classroom Board v1

## 1. Visual Theme & Atmosphere

A sunlit early-years teacher's working wall and music-room table — never aged parchment and never generic white SaaS. Every block on screen behaves like a real physical object a teacher picks up before morning circle: stitched wool-felt grade tabs along the top edge, a heavy indigo-denim apron panel and wooden songbook shelf, crisp cream paper lesson slips taped or paperclipped onto a recessed wooden-framed cork pinboard, and embroidered cloth character badges grounded in handmade felt dioramas.

*Our Circle Promise* is woven silently into every layout decision rather than preached as a policy banner: calm focal points, generous breathing room, welcoming open-circle dioramas, dignified practical copy for working teachers, and music placed right at the center of every lesson.

### Implementation Authority Order
Changes flow strictly in this order — never invent colors or hardcoded character paths inside React components:
1. `DESIGN.md` — composition, hierarchy, materials, exact Register 02 hues, and artwork roles
2. `characters.mdx` — official cast identity, curriculum scope, roles, and approved artwork paths
3. `tokens.css` — cross-medium semantic tokens
4. `app/globals.css` — exact `--cast-<character>-color` variables and live CSS rules
5. `app/brand-assets.css` — semantic asset bindings (`data-character` + role classes)

### Locked Visual Source References (`D-19`, `D-32`)
All 11 approved reference boards in `Stitch-Upload-Pack/` (`V1`–`V6` in `01-vault-ui-boards/` and `P1`–`P5` in `01-visual-references/`):
1. **Grade Workspace (`P1` `01-grade-workspace-reference.png`):** Five stitched-felt grade tabs across the top (raised active `"YOU ARE HERE"` tab), stitched dark-indigo denim teacher welcome panel on the left, clean matte paper learning-path strips in the center with peeking full-body cast teachers, and a recessed inset cork pinboard on the right holding pinned teacher slips and a look-for sticky note.
2. **Working Wall Inset Details (`P2`/`V3` `02-working-wall-cork-reference.png` & `vault-ui-03-working-wall-responsive-spec-board.png`):** Recessed inset cork frames with crisp white pinned sequence cards, red double-loop paperclips on ruled reflection sheets, and deep chalkboard-green (`#1E3A2F`) structural accents.
3. **Songbook Shelf (`P2` `03-songbook-denim-shelf-reference.png`):** Top stitched activity ribbon above a dark woven denim shelf and turned wooden ledge holding tabbed linen song folders with circular embroidered animal cloth badges crediting **Kathy Reid-Naiman**, plus a stitched featured-activity card underneath.
4. **Homepage Open-Circle Hero & Studio Boards (`P4` `04-home-open-circle-hero.png`, `V1`, `V2`, `V5`, `V6`):** Felt diorama pinned like a real classroom photograph with pushpins beside a taped `"New this week"` paper card on a clean studio wall — cork stays strictly inside framed inset sections, never behind the full page.
5. **Lesson Step Flow & 3-Screen Vertical Progression (`P5` `05-lesson-step-flow-reference.png` & `V4`):** Numbered stitched-denim circle step badges (`1`–`5`), dashed paper dividers, song & album ribbon stitched directly beneath the lesson title, and a clean bottom `Get Ready` / `Notice` strip.
6. **Canonical Cast & Hue System (`06-register-02-cast-colors.png` & `omhas-character-curriculum-style-guide-applied-design.pdf`):** Eight exact declared teacher hues paired with `color-mix(in oklch, var(--cast-<teacher>-color) 65%, white)` for the eight learners, supporting 3 live CSS shapes (`circle`, `square`, `rectangle`) behind unchanged transparent face artwork.
7. **About & Contract-Work Portfolio (`P3` `07-about-red-thread-portfolio.png`):** Deep midnight-indigo (`#0D2045`) studio header with the embroidered oak tree emblem above a stitched cream felt portfolio sheet bisected by a signature hand-knotted red thread divider (`#C93E2F`).

---

## 2. Color Palette & Roles

### Classroom Surfaces & Materials
- **Sunlit Studio Wall (`{colors.studio-wall}` `#F7F3EB`):** Clean, matte light-neutral page canvas. Never aged, blotched, or yellowed parchment.
- **Warm Wall Band (`{colors.studio-wall-warm}` `#EFE9DC`):** Soft secondary surface for subtle section contrast without heavy borders.
- **Crisp Classroom Paper (`{colors.paper-note}` `#FDFBF7`):** Physical note cards, lesson sheets, checklists, grade-tab stitched paper label plates (`grade-tab-label-plate`), and tabbed songbook folders — paired with hairline `{colors.paper-ruled-line}` (`#DCE3EC`) ruled lines and soft diffused contact shadow.
- **Indigo Teacher Denim (`{colors.primary}` `#183B63` / deep shelf `{colors.denim-indigo-deep}` `#102846`):** Left teacher welcome apron, songbook shelf backdrop, and numbered lesson step badges. Layered subtly with woven indigo denim texture and warm stitched inner keylines.
- **Chalkboard Pine (`{colors.chalkboard-green}` `#1E3A2F`):** Structural dark green classroom accent with `{colors.ink-chalk-gold}` (`#F2C76E`) chalk highlights.
- **Midnight Studio Indigo (`{colors.midnight-studio}` `#0D2045`):** Portfolio and brand-emblem banner background on `/about` and footer anchors.
- **Inset Natural Cork (`{colors.cork-inset-base}` `#B98856`) framed in Warm Oak (`{colors.cork-frame-wood}` `#7E5634`):** Strictly recessed inside wooden-framed inset panels with inner shadow to segment pinned cards. Never used as a full-page backdrop and never holding loose body copy directly on cork.
- **Turned Wood Ledge (`{colors.wood-ledge}` `#A8743E`):** Shelf bar supporting tabbed song folders on `/songs`.
- **Sticky Note Canary (`{colors.sticky-yellow}` `#F6DF87`):** Small angled teacher look-for notes pinned onto inset cork.
- **Masking Tape Blue (`{colors.tape-blue}` `#3B6FA0`):** Paper-note anchoring tape accents.
- **Hand-Knotted Story Thread (`{colors.thread-red}` `#C93E2F`):** Signature editorial divider on `/about`.

### Ink & Actions (All WCAG AA+ Checked)
- **Classroom Ink (`{colors.ink-primary}` `#17202A`):** Primary headlines and body copy on studio wall, paper notes, grade-tab paper label plates, sticky yellow, and light-capable Register 02 felt tabs.
- **Graphite Pencil (`{colors.ink-secondary}` `#475464`):** Secondary descriptions, song metadata, and grade subtitles.
- **Chalk Cream (`{colors.ink-on-dark}` `#F8F5EE`):** All text on indigo denim, chalkboard green, midnight studio, and action buttons.
- **Forest Classroom Action (`{colors.secondary}` `#23593F`):** Primary teacher actions and outbound **Listen on Spotify** / lesson CTAs.
- **Barn Red Media Action (`{colors.cta-barn}` `#A63429`):** Outbound **Watch on YouTube** links and active craft pins.

### Register 02 — Exact Declared Hues (Zero Hue Drift, `D-28` & `D-30`)
Every teacher hue is preserved at its **exact** declared Register 02 hex value — no darkened `felt-tab-*` variants and never sampled from portrait pixels. On stitched felt grade tabs (`grade-tab-*`), exact Register 02 felt fills pair with either `{colors.ink-primary}` (`#17202A`) where contrast >= 4.5:1 (`Daycare`, `Preschool`, `Kindergarten`) or a crisp stitched `{colors.paper-note}` (`#FDFBF7`) label plate (`grade-tab-label-plate`, `#17202A` ink, >15:1 contrast) on every tab (`Grade 1`, `Grade 2`, and optionally all 5 tabs for uniform tactile craft).

Learners derive programmatically from their paired teacher hue via `color-mix(in oklch, var(--cast-<teacher>-color) 65%, white)`:
- **Daycare — Miss Puddles** *(Early Learning · Movement · SEL · display "Daycare" without a conflicting age range)*: `{colors.cast-miss-puddles}` (`#F6AF32`) → learner **Penny** (`{colors.cast-penny-learner}` `#F9CB7A`) · `data-character="miss-puddles"`.
- **Preschool — Miss Maisy** *(Community · Science · Food & Health)*: `{colors.cast-miss-maisy}` (`#6B9A7A`) → learner **Scout** (`{colors.cast-scout-learner}` `#8DCAA8`) · `data-character="miss-maisy"`.
- **Kindergarten — Old MacDonald** *(Headmaster · Music · Community · Literacy)*: `{colors.cast-old-macdonald}` (`#B87A4A`) → learner **Maisy** (`{colors.cast-maisy-learner}` `#E8C8A0`) · `data-character="old-macdonald"`.
- **Kindergarten Music Co-Lead — Mr Rusty** *(Music · Rhythm · Counting · Dance)*: `{colors.cast-mr-rusty}` (`#3589C4`) → learner **Rusty** (`{colors.cast-rusty-learner}` `#72AAD2`) · `data-character="mr-rusty"`.
- **Grade 1 — Miss Hayley** *(Literacy · Music · Drama)*: `{colors.cast-miss-hayley}` (`#D95C86`) → learner **Whiskers** (`{colors.cast-whiskers-learner}` `#E695B0`) · `data-character="miss-hayley"`.
- **Grade 2 — Mr Maisy** *(Physical Education · Health)*: `{colors.cast-mr-maisy}` (`#C45D62`) → learner **Hopper** (`{colors.cast-hopper-learner}` `#E66C71`) · `data-character="mr-maisy"`.
- **Whole School — Mr Sam** *(Mathematics · Science · Engineering)*: `{colors.cast-mr-sam}` (`#2A9A9A`) → learner **Sam** (`{colors.cast-sam-learner}` `#6CB1B1`) · `data-character="mr-sam"`.
- **Whole School — Mr Puddles** *(Science · Visual Arts · Communication)*: `{colors.cast-mr-puddles}` (`#5367B5`) → learner **Puddles** (`{colors.cast-puddles-learner}` `#8F9CCF`) · `data-character="mr-puddles"`.

### Character Live CSS Geometry & 3-Role Artwork Rules (`D-29`)
The transparent character artwork remains unchanged; semantic color belongs strictly to the live CSS surface behind it:
1. **Live CSS Face-Patch (`data-character="<key>" class="character-face-patch"` + `face-patch-transparent` artwork):** Supports all **3 live geometry shapes** required by the layout — **`circle`** (`cast-patch-circle`, 56px full round), **`square`** (`cast-patch-square`, 56px soft 8px corner), and **`rectangle`** (`cast-patch-rectangle`, 128×56px wide header/subject band) — filled directly with `--cast-<character>-color`. Used on lesson cards, subject strips, headers, and curriculum weave markers. Never bake a background into portrait PNGs and never sample hex values from pixels.
2. **Embroidered Cloth Badge (`high-res-cloth` circular medallion):** Used on physical fabric/linen anchors — the 5 stitched wool-felt grade tabs, the tabbed linen songbook folders on `/songs`, and the `/about` teacher roster strip.
3. **Full-Body Cutout (`full-body-transparent`):** Used for warm human/character presence — Old MacDonald / grade lead standing inside the stitched indigo-denim welcome apron, and teachers gently peeking beside learning-path cards or lesson title headers.

---

## 3. Typography Rules

- **Display & Headings — Fraunces (`{typography.display}` 44px, `{typography.h1}` 36px, `{typography.h2}` 26px, `{typography.h3}` 20px):** Warm, storybook soft-serif with tight display tracking (`-0.02em` to `-0.01em`). Used for page titles, song titles, and studio statements.
- **Reading & UI — Nunito (`{typography.body-lg}` 18px, `{typography.body-md}` 16px, `{typography.label-md}` 14px, `{typography.label-sm}` 12px):** Friendly, open-aperture rounded sans-serif built for fast classroom scanning on laptop, tablet, or projector. Body copy stays at 16px–18px with 1.55–1.6 line-height and 45–70 character measure.
- **Handwritten Margin Accent — Caveat (`{typography.hand-note}` 22px):** Reserved exclusively for small human touches: photo captions (`morning circle — week one`), pinned sticky tips, and the `"Welcome, Teacher!"` greeting on the denim panel. Never used for paragraphs, navigation, or lesson body instructions.

---

## 4. Component Stylings

- **Top Navigation Bar:** Quiet matte wall strip (`72px` desktop) with the circular embroidered oak emblem on the left and exactly four links (`Home`, `Grades`, `Songs`, `About`) — zero search bar, zero dark-mode toggle, zero cluttered badges.
- **Stitched Felt Grade Tabs (`grade-tab-*` + `grade-tab-label-plate`):** Five gently rounded wool-felt folder tabs (`12px` top corners) in the **exact** Register 02 teacher hexes (`#F6AF32`, `#6B9A7A`, `#B87A4A`, `#D95C86`, `#C45D62`) with dashed inner stitch strokes (`1.5px` dashed at 40% opacity). Each tab displays the grade lead's embroidered **cloth badge** and a crisp stitched `#FDFBF7` paper label plate (`#17202A` ink) naming the grade and lead teacher so every tab passes WCAG AAA contrast with zero hue drift. The active tab lifts taller with a stitched `"YOU ARE HERE"` paper pill.
- **Inset Cork Pinboard:** Always bounded inside a warm oak wood frame (`6px–10px` border + subtle recessed inner shadow). Text never sits directly on cork — every piece of content on cork lives on a crisp `{colors.paper-note}` slip or `{colors.sticky-yellow}` sticky note anchored by a pushpin, tape strip, or double-loop paperclip.
- **Paper Note Cards (`paper-note-card`):** Gently rounded corners (`12px`), crisp `#FDFBF7` matte paper stock, delicate hairline edge, soft contact drop shadow (`0 4px 14px rgba(23,32,42,0.08)`), optional subtle horizontal ruled lines (`{colors.paper-ruled-line}`) on checklist and reflection slips.
- **Stitched Denim Panels & Song Shelf (`denim-welcome-panel`, `denim-song-shelf`):** Generously rounded corners (`18px`), deep indigo denim tile texture with subtle stitched perimeter keyline, grounding either the teacher welcome rail or the wooden-ledge songbook shelf.
- **Songbook Folder Tabs (`/songs`):** Tabbed cream linen folders resting on the turned wooden shelf rail; each folder displays a circular embroidered **cloth badge**, the song title in Fraunces, **Kathy Reid-Naiman** attribution, and age-band label, opening into an activity card with **Listen on Spotify** (`{colors.secondary}`) and **Watch on YouTube** (`{colors.cta-barn}`) outbound buttons.
- **Numbered Lesson Step Badges:** Circular stitched-denim medallions (`48px`, `9999px` circle radius) with bold cream numerals paired with dashed-border paper step blocks (`1 Hear` → `2 Sing & Move` → `3 Build Together` → `4 Notice the Learning`).

---

## 5. Layout Principles

- **Desktop Canvas (`1440px` reference, `1240px` max content width):** Generous outer breathing room (`36px–56px` macro section spacing) so the site feels like a calm, organized classroom wall before children arrive.
- **Asymmetric Tactile Balance:** Grade pages use a deliberate 3-zone rhythm — dark indigo denim welcome anchor (`26%`), sunlit paper learning-path core (`44%`), recessed inset cork utility board (`30%`) — stacking cleanly on mobile (`390px`) into horizontal swipeable felt tabs → learning paths → pinned song/prep slips.
- **Attribution Split:** Every footer, song shelf, and `/about` page clearly separates **Music: Kathy Reid-Naiman / Merriweather Records** from **Creative Direction, Video, Art & Web: Jesse Naiman**.

---

## 6. Do's and Don'ts

- **Don't** use yellowed, stained, or distressed parchment textures anywhere on the site.
- **Don't** cover the entire page viewport in cork; cork only lives inside framed recessed sections.
- **Don't** darken, tint, or drift the 8 declared Register 02 teacher hexes (zero invented `felt-tab-*` hexes).
- **Don't** sample character colors from portrait pixels or bake backgrounds into transparent character art.
- **Don't** place raw text directly over cork, photographs, or mid-tone felt without a crisp `#FDFBF7` paper slip/label plate passing WCAG AA (`>= 4.5:1`).
- **Don't** build fake non-saving SaaS widgets (`Assessments`, `Reports`, `My Class`, empty textareas that discard typing, or a search box).
- **Don't** embed self-hosted video players; every song and video drives outbound traffic to **Spotify** and **YouTube**.
- **Don't** turn *Our Circle Promise* into a preachy policy poster or add generic resume headers (`"What employers should know"`).
- **Don't** misassign teachers outside their canonical Register 02 grades and subjects (Grade 2 belongs to Mr Maisy `#C45D62`; Mr Sam `#2A9A9A` and Mr Puddles `#5367B5` are Whole-School specialists).
- **Do** support all 3 live CSS geometry shapes (`circle`, `square`, `rectangle`) for `data-character` + `class="character-face-patch"` and keep the 3 artwork roles distinct (`cloth badge`, `face-patch`, `full-body`).
- **Do** validate every token and contrast pair with `npx @google/design.md lint DESIGN.md` before merging UI PRs.
