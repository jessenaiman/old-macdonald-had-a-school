# Style & Web Design Specification: Old MacDonald Classroom Board
**Stitch Project ID:** `3219053475589487543`

> **Single Source of Truth:** Read this file before creating, styling, or reviewing any page, component, or Stitch screen. Every surface, type role, character color pairing, and anti-slop constraint below is settled so themes never clash or drift across routes.

---

## 1. Visual Theme & Brand Job
A sunlit handcrafted classroom feltboard and studio-linen teacher hub built for one primary flow: help early-years teachers start a real **Kathy Reid-Naiman (Merriweather Records)** recording immediately while grabbing the matching song-first classroom lesson and printable sheet.

- **Tactile Atmosphere:** Bright sunlit woven studio linen (`#F7F3EB`), Dark Pine Chalkboard Felt (`#1E3A2F`) inset boards, Heathered Oatmeal Wool Felt (`#EAE3D5`) trays, crisp cream paper notes (`#FDFBF7`), Deep Indigo Wool Felt (`#102846` / `#183B63`) shelf & footer walls, and physical fasteners (brass brads, binder clips, masking tape, red wool thread).
- **Hard Bans (Anti-Slop & Show-Don't-Tell Guardrails):**
  - **Characters are VISUALS, never UI text labels:** Never print internal character names (`Old MacDonald` character, `Miss Puddles`, `Mr Rusty`, `Miss Hayley`, `Mr Sam`, `Mr Maisy`, `Miss Maisy`, `Mr Puddles`, `Penny`, `Scout`, `Maisy`, `Whiskers`, `Hopper`, `Rusty`, `Sam`, `Puddles`) as text pills, captions, signatures, button labels (`"Explore with Mr Rusty"`), or grade sub-labels (`"Daycare · Miss Puddles"`). Represent them strictly through their visual portraits (`face-patches`, `cloth-badges`, `full-body` cutouts), their Register 02 felt colors, and stitched felt icons (`05-icons`). (Only the school name itself — `"Old MacDonald Had a School"` — appears as words.)
  - **Show the design, never narrate the design:** Never write internal art-direction, CSS, or system jargon in user-facing copy (ban phrases like `"Classroom Working Wall"`, `"Handcrafted Studio Set"`, `"Zero-Distraction Art"`, `"Eight distinct hue families"`, `"Standing linen song folders resting on the classroom oak ledge"`, `"Browser-native circle guide"`, `"Clean one-page browser print layout"`, or `"Staff Roster"`). Use plain teacher-facing language (`Explore Lessons by Subject`, `Circle Prep & Notes`, `Preschool Room`).
  - **Zero yellowish office cork** (`#B98856`) and **zero aged parchment** anywhere.
  - **Zero white sticker plates overlaid on Grade felt tabs** — dyed wool felt swatches carry crisp `#0B1117` dark ink directly alongside a circular visual character badge so their hue stays rich and passes WCAG AA/AAA (`4.60:1`–`10.03:1`). Never place low-contrast white text on Register 02 pastel/midtone felt swatches.
  - **Zero generic white SaaS cards** with identical padding inside pine pinboards — subject notes should feel varied with authentic paper stocks (`ruled`, `grid`, `sage`, `rose`, `warm`) and stitched felt subject icons (`05-icons`).
  - **Zero floating overlay badges** on top of worksheet or photo thumbnails (keep tags cleanly in the metadata below).
  - **Zero agency/pitch nav clutter:** Top header contains only the brand mark, `Songs`, `About`, and `▶ Watch & Listen` (`No "Work With Jesse"` in primary navigation or footer nav).
  - **Zero dark-on-dark or pale-on-pale button/row contrast failures:** Never place dark pine buttons (`#1E3A2F`) on dark navy (`#183B63`), and keep `On-Site Lyric & Chord Teaching Sheets` cards (`"A Smooth Road"`, etc.) crisp `#FDFBF7` with distinct borders and `#17202A` ink (`>= 4.5:1`).

---

## 2. Calibrated Color System & WCAG Ink Rules

### Structural Surfaces & Inks
- **Sunlit Studio Linen (`#F7F3EB`):** Primary full-page canvas.
- **Heathered Oatmeal Wool Felt (`#EAE3D5`):** Soft horizontal tray backing (Grade tab rail, printable sheet strip).
- **Dark Pine Chalkboard Felt (`#1E3A2F`):** Recessed pinboard backdrop for subject boards, repertoire shelves, and daily lesson prep notes.
- **Deep Indigo Wool Felt (`#183B63`) & Deep Navy (`#102846`):** Brand headings (`H1`, `H2`), primary `Watch & Listen` CTA, Songbook shelf walls, and site footer anchor (with `#F8F5EE` cream & `#F2C76E` gold high-contrast ink).
- **Warm Barn Red (`#9F352E`):** Red notebook margin lines, YouTube `▶` watch actions, red pushpins, stitched wool accents.
- **Crisp Classroom Paper (`#FDFBF7`):** Card/notebook note base with deep Ink `#17202A` (`> 14:1` contrast) and Slate Secondary Ink `#475464` (`7.3:1` contrast).
- **Near-Black Felt Ink (`#0B1117`):** Required text color directly on **all 5 dyed Register 02 Grade felt buttons/badges** (`#F6AF32`, `#6B9A7A`, `#B87A4A`, `#D95C86`, `#C45D62`) and student swatches.

### Internal 16-Color Character & Asset Mapping (Code/Asset Lookup Only — Do Not Print Names as UI Labels)
Staff members hold rich base hues; their paired Student learners shift lighter within the same hue family. Never invent arbitrary colors outside these 16 hexes:

| Role / Binding | Staff Teacher (Base) | Ink Directly on Felt | Paired Student (Lighter Shift) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Daycare Lead** | Miss Puddles `#F6AF32` | `#0B1117` (`10.03:1`) | Penny `#F9CB7A` | Warm harvest gold; use `#0B1117` ink |
| **Preschool Lead** | Miss Maisy `#6B9A7A` | `#0B1117` (`5.90:1`) | Scout `#8DCAA8` | Botanical sage felt |
| **Kindergarten Lead** | Old MacDonald `#B87A4A` | `#0B1117` (`5.35:1`) | Maisy `#E8C8A0` | Caramel russet felt |
| **Grade 1 Lead** | Miss Hayley `#D95C86` | `#0B1117` (`5.26:1`) | Whiskers `#E695B0` | Berry rose felt (`Grade 1` learner = **Whiskers**, never Puddles) |
| **Grade 2 Lead** | Mr Maisy `#C45D62` | `#0B1117` (`4.60:1`) | Hopper `#E66C71` | Warm barn terracotta felt |
| **Music & Dance Specialist** | Mr Rusty `#3589C4` | `#0B1117` (`4.99:1`) | Rusty `#72AAD2` | Sky/denim blue; pairs cleanly with Kindergarten music |
| **STEM / Math & Building** | Mr Sam `#2A9A9A` | `#0B1117` (`5.59:1`) | Sam `#6CB1B1` | Teal workbench hue |
| **Visual Arts & Science** | Mr Puddles `#5367B5` | `#FDFBF7` (`5.11:1`) | Puddles `#8F9CCF` | Indigo violet felt |

---

## 3. Coherent Content & Song-to-Character Visual Bindings
Every interactive song block (`New this week`, `Songs to repeat`, `Fresh recordings`, `Songbook Shelf`) and every Subject card carries its **visual Character portrait (`face-patches` / `cloth-badges`) + Register 02 felt color swatch + dimensional felt object icon (`05-icons`)** — without printing the internal character name in UI copy:
- **Song ↔ Character ↔ Object examples:**
  - *Here's a Bunny* (`3pcNSRUXkEc`) → **Hopper** (`#E66C71`) + **Miss Hayley** (`#D95C86`) + storytelling puppet/bunny cue.
  - *Old MacDonald Had a Band* (`cadY2_t5gAU`) → **Old MacDonald** (`#B87A4A`) + **Maisy** (`#E8C8A0`) + **Mr Rusty** (`#3589C4`) + stitched felt banjo (`11-instrument-banjo-strap.webp`).
  - *Over in the Meadow* (`zuVsgsEaZ94`) → **Miss Maisy** (`#6B9A7A`) + **Scout** (`#8DCAA8`) + early learning blocks/story cue.
  - *Plant Your Seeds With Care* (`-gAhTPp4E7w`) → **Miss Maisy / Mr Sam** + felted seed packet & trowel (`23-garden-seed-packet-trowel.webp`).
  - *Ten Little Candles* (`5Ho9aiPIlMI`) → **Old MacDonald / Mr Sam** + counting abacus/blocks (`subject-math-building.webp`).
  - *I Went Down into the Barnyard* (`HIPiJHj6wKw`) → **Miss Puddles** (`#F6AF32`) + **Penny** (`#F9CB7A`) + felt shape blocks (`07-early-learning-shape-blocks.webp`).
- **Attribution Guardrails:** Credit **only Kathy Reid-Naiman / Merriweather Records** for all music & recordings. Credit **Jesse Naiman** strictly for Creative Direction, Visual Worlds, Video, Art & Web (never teacher/educator credentials).

---

## 4. Typography Rules
- **Display & Board Headings (`H1`, `H2`):** `Merriweather` (`700`), crisp tight tracking (`-0.02em`), minimum `1.5×` scale step above body copy. Reserve `Merriweather` for true section/page titles rather than tiny row items.
- **UI & Body Copy:** `Nunito Sans` (`400–800`), minimum `15px–16px` readable body, relaxed line height (`1.45–1.6`), `65ch` max measure, crisp bold `Nunito Sans` for track/lesson row titles.
- **Handwritten Stickers (`Caveat`):** Strictly for brief teacher margin quotes and chalk sticky notes.

---

## 5. Layout, Chrome & Component Rules
- **Unified Header & Footer (Every Route):**
  - Top bar: Oak emblem + `"Old MacDonald Had a School"` on left; **`Songs`**, **`About`**, and pill CTA **`▶ Watch & Listen`** on right.
  - Second row: **5 Solid Stitched Wool-Felt Grade Folder Tabs** (`Daycare`, `Preschool`, `Kindergarten`, `Grade 1`, `Grade 2`) with each circular visual character cloth badge + `#0B1117` direct typography (zero white sticker boxes, zero character name text).
  - Footer: High-contrast Deep Indigo wool-felt bookend (`#102846`) with music attribution, visual credits, and clean grade/song navigation.
- **Homepage Flow:**
  1. **Asymmetric Hero (`50/50` split):** Editorial headline + red-margin lined `"New this week"` song/lesson sheet (with circular visual character badges + matching felt color indicators, zero name labels) beside framed Open Circle Red Barn diorama (`scene-home-open-circle-canon`).
  2. **Binder-Clipped Quick-Play Strip:** Two-column ruled paper anchored by a black binder clip (`Songs to repeat` | `Fresh recordings`), color-coded visually per song with fast YouTube/Merriweather & Lesson triggers.
  3. **Dark Pine Subject Pinboard:** 6 varied-paper Subject notes (`Music & Dance`, `Science & Arts`, `Math & Building`, `Literacy & Drama`, `Early Learning & Songs`, `Community & Care`) pinned with visual character medallions + real stitched felt subject icons (`05-icons`), showing real topic counts cleanly without written character names.
  4. **Printable Classroom Sheets + Closing Songbook & Story Band:** Clean non-overlapping worksheet cards, high-contrast closing songbook CTA + schoolhouse frame, and `#102846` footer.
- **Micro-Interactions:** Cards lift cleanly `2px` on hover; portraits/diorama frames scale smoothly `1.02×` inside `overflow-hidden`; buttons step on hover and press on active; interactive targets maintain `>= 44px` minimum height and crisp `#183B63` `:focus-visible` outlines.
