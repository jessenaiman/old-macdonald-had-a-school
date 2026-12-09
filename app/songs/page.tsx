import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Music } from "lucide-react";
import { listSongs } from "@/lib/data";
import type { GradeKey } from "@/lib/grade-routes";
import {
  getCuratedKathyRepertoire,
  SONGBOOK_SHELF_FOLDERS,
} from "@/lib/kathy-repertoire";
import { TEACHER_GRADE_ITEMS } from "@/components/site-navigation";
import {
  CharacterFacePatch,
  CharacterMedallion,
  InsetCorkPanel,
  PinnedCottonNote,
} from "@/components/working-wall/TactileClassroomPrimitives";

export const metadata: Metadata = {
  title: "Songbook Shelf | Old MacDonald Had a School",
  description:
    "Curated early-years classroom songs and circle routines recorded by Kathy Reid-Naiman (Merriweather Records), paired with ready-to-lead movement guides.",
};

function parseGradeFilter(raw: string | string[] | undefined): GradeKey | undefined {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val === "daycare" || val === "pre-school" || val === "kindergarten" || val === "grade-one" || val === "grade-two") {
    return val;
  }
  if (val === "preschool") return "pre-school";
  return undefined;
}

export default async function SongsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const activeGrade = parseGradeFilter(params.grade);
  const selectedFolderId =
    (Array.isArray(params.folder) ? params.folder[0] : params.folder) ?? "meadow";
  const activeFolder =
    SONGBOOK_SHELF_FOLDERS.find((f) => f.id === selectedFolderId) ?? SONGBOOK_SHELF_FOLDERS[1];

  const curatedSongs = getCuratedKathyRepertoire(activeGrade);

  // Supplement with verified Kathy Reid-Naiman teaching sheets from read-only omhas.db (D-46 / D-47)
  const kathyDbSheets = listSongs({})
    .filter((s) => !s.artist || /kathy\s*reid[- ]naiman/i.test(s.artist))
    .slice(0, 12);

  return (
    <div className="surface-studio-linen flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-9 px-4 py-7 sm:px-6 lg:px-8">
        {/* TOP STITCHED RIBBON (Zero Search Bar) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dfd4c1] bg-paper-note/90 px-4 py-2.5 shadow-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-studio-wall-warm px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
              <Music className="size-3.5" aria-hidden />
              Sing · Move · Notice
            </span>
            <p className="font-heading text-sm italic text-ink-secondary sm:text-base">
              One learning focus. A familiar song whenever you return.
            </p>
          </div>
          <span className="text-xs font-bold text-ink-secondary">
             Kathy Reid-Naiman · Merriweather Records
          </span>
        </div>

        {/* HERO WOVEN INDIGO-DENIM SONGBOOK SHELF & TURNED OAK LEDGE (Screen 4 v4) */}
        <section
          aria-labelledby="shelf-heading"
          className="surface-denim-shelf relative overflow-hidden rounded-3xl p-5 shadow-xl sm:p-8"
        >
          {/* Fuzzy Stitched Wool-Felt Book-Edge Grade Filter Tabs */}
          <nav aria-label="Filter songbook by grade room" className="flex flex-wrap items-end gap-2 border-b border-white/15 pb-5">
            <Link
              href="/songs"
              aria-current={!activeGrade ? "page" : undefined}
              className={`felt-stitch-card relative rounded-xl border px-4 py-2 text-xs font-extrabold tracking-wide transition-transform ${
                !activeGrade
                  ? "border-ink-chalk-gold bg-primary text-ink-on-dark shadow-md -translate-y-0.5"
                  : "border-white/25 bg-midnight-studio/80 text-ink-on-dark/85 hover:-translate-y-0.5"
              }`}
            >
              • All Songs
            </Link>
            {TEACHER_GRADE_ITEMS.map((g) => {
              const isSelected = activeGrade === g.key;
              return (
                <Link
                  key={g.key}
                  href={`/songs?grade=${g.key}&folder=${activeFolder.id}`}
                  aria-current={isSelected ? "page" : undefined}
                  style={{ backgroundColor: g.hex }}
                  className={`felt-stitch-card relative flex items-center gap-2 rounded-xl border border-[#0b1117]/25 px-4 py-2 text-xs font-extrabold tracking-wide text-[#0b1117] transition-transform ${
                    isSelected
                      ? "-translate-y-1 ring-2 ring-paper-note shadow-lg py-2.5"
                      : "opacity-95 hover:-translate-y-0.5"
                  }`}
                >
                  <span className="felt-stitch-inner-dark" aria-hidden />
                  <span className="relative z-10">{g.label}</span>
                  {isSelected && (
                    <span className="relative z-10 rounded-full bg-[#102846] px-2 py-0.5 text-[9px] font-black uppercase text-paper-note">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-chalk-gold">
                Morning Circle &amp; Story Time
              </p>
              <h1 id="shelf-heading" className="mt-1 font-heading text-3xl font-bold text-ink-on-dark sm:text-4xl">
                Choose a song for today
              </h1>
            </div>
            <p className="text-xs font-semibold text-[#dbe6f7]">
              Select a folder for circle actions, audio links, and the matching guide
            </p>
          </div>

          {/* 4 Standing Cream Linen Song Folders */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SONGBOOK_SHELF_FOLDERS.map((folder) => {
              const isSelected = folder.id === activeFolder.id;
              return (
                <div
                  key={folder.id}
                  className={`relative flex flex-col justify-between rounded-t-2xl bg-paper-note p-5 text-center text-ink-primary shadow-lg transition-transform ${
                    isSelected ? "lg:-translate-y-2 ring-2 ring-ink-chalk-gold" : "hover:-translate-y-1"
                  }`}
                >
                  {/* Folder Top Tab */}
                  <span className="absolute -top-3 left-4 rounded-t-lg border border-b-0 border-black/10 bg-paper-note px-3 py-0.5 text-[10px] font-bold text-ink-secondary">
                    {folder.folderNumber}
                  </span>

                  <div className="mt-1 flex flex-col items-center">
                    <CharacterMedallion
                      character={folder.teacherKey}
                      size={96}
                      className="size-24"
                    />
                    <span className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-ink-secondary">
                      {folder.gradeLabel}
                    </span>
                    <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-ink-primary">
                      {folder.title}
                    </h2>
                    <p className="mt-1 text-xs font-extrabold text-cta-barn">
                      Kathy Reid-Naiman
                    </p>
                    <p className="text-[11px] text-ink-secondary">
                      {folder.album} · {folder.durationLabel}
                    </p>
                  </div>

                  <Link
                    href={`/songs?${activeGrade ? `grade=${activeGrade}&` : ""}folder=${folder.id}#selected-song`}
                    scroll={false}
                    className={`mt-4 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold transition-colors ${
                      isSelected
                        ? "bg-studio-wall-warm text-ink-primary"
                        : "border border-border bg-paper-note text-ink-primary hover:bg-studio-wall"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="size-3.5 text-secondary" aria-hidden />
                        Loaded in Daily Desk
                      </>
                    ) : (
                      "Select Track"
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Continuous Turned Natural Oak Shelf Ledge (#A8743E) */}
          <div
            aria-hidden
            className="h-5 w-full rounded-b-xl rounded-t-xs border-t border-white/25 bg-[linear-gradient(180deg,#b98349_0%,#96632e_60%,#744a1f_100%)] shadow-[0_10px_18px_rgba(0,0,0,0.4)]"
          />
        </section>

        {/* SELECTED LESSON CARD WITH SAM CO-LEARNER & OUTBOUND BUTTONS */}
        <section id="selected-song" aria-label="Selected song classroom card">
          <PinnedCottonNote
            fastener="tape"
            className="grid items-center gap-6 p-6 lg:grid-cols-[230px_1fr_210px]"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-cta-barn px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-on-dark">
                ★ Selected Lesson Card
              </span>
              <div className="flex items-center gap-3">
                <CharacterFacePatch
                  character={activeFolder.learnerKey}
                  shape="circle"
                  size={48}
                  className="size-12"
                />
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-secondary">
                    Classroom Focus
                  </p>
                  <p className="font-heading text-sm font-bold text-ink-primary">
                    {activeFolder.gradeLabel}
                  </p>
                  <p className="text-xs text-ink-secondary">{activeFolder.album}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h2 className="font-heading text-xl font-bold text-ink-primary">
                  {activeFolder.title}
                </h2>
                <span className="text-xs font-bold text-secondary">{activeFolder.gradeLabel}</span>
              </div>
              <p className="text-xs font-semibold text-ink-secondary">
                Recorded by Kathy Reid-Naiman / Merriweather Records · {activeFolder.album}
              </p>
              <p className="text-sm leading-relaxed text-ink-primary">{activeFolder.cueSummary}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                <strong className="uppercase tracking-wider text-ink-primary">Movement Choices:</strong>
                <span className="rounded bg-studio-wall px-2 py-0.5 font-semibold">Standing</span>
                <span className="rounded bg-studio-wall px-2 py-0.5 font-semibold">Seated</span>
                <span className="rounded bg-studio-wall px-2 py-0.5 font-semibold">Gesture Only</span>
                <span className="rounded bg-studio-wall px-2 py-0.5 font-semibold">Echo Clap</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={activeFolder.merriweatherUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-secondary px-4 py-2.5 text-xs font-extrabold text-ink-on-dark shadow-xs hover:opacity-95"
              >
                Listen on Merriweather ↗
              </a>
              <a
                href={activeFolder.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-cta-barn px-4 py-2.5 text-xs font-extrabold text-ink-on-dark shadow-xs hover:opacity-95"
              >
                Watch on YouTube ↗
              </a>
              <Link
                href={activeFolder.lessonHref}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-extrabold text-ink-on-dark shadow-xs hover:opacity-95"
              >
                Open Linked Lesson →
              </Link>
            </div>
          </PinnedCottonNote>
        </section>

        {/* DARK PINE CHALKBOARD FELT REPERTOIRE BOARD */}
        <InsetCorkPanel
          title="Classroom Song Repertoire"
          subtitle="Curated early-years recordings and circle activities by Kathy Reid-Naiman (Merriweather Records)"
          badgeText={`${curatedSongs.length} Songs`}
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {curatedSongs.map((song, index) => (
              <PinnedCottonNote
                key={song.youtubeId}
                fastener={index % 3 === 0 ? "pushpin-red" : index % 3 === 1 ? "pushpin-blue" : "pushpin-green"}
                className="flex flex-col justify-between pt-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: song.hex }}
                      className="rounded-full border border-[#0b1117]/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0b1117]"
                    >
                      • {song.gradeLabel} · {song.durationLabel}
                    </span>
                    <span className="truncate text-[11px] font-bold text-cta-barn">
                      {song.album}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5">
                    <CharacterFacePatch
                      character={song.teacherKey}
                      shape="circle"
                      size={32}
                      className="size-8 shrink-0"
                    />
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-secondary">
                        Track {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-heading text-lg font-bold leading-snug text-ink-primary">
                        {song.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {song.cueSummary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs font-extrabold">
                  <a
                    href={song.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cta-barn hover:underline"
                  >
                    YouTube <ExternalLink className="size-3" aria-hidden />
                  </a>
                  {song.lessonHref ? (
                    <Link
                      href={song.lessonHref}
                      className="rounded-lg bg-studio-wall-warm px-3 py-1.5 text-ink-primary hover:bg-muted"
                    >
                      Lesson Guide →
                    </Link>
                  ) : (
                    <a
                      href="https://kathyreidnaiman.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-studio-wall-warm px-3 py-1.5 text-ink-primary hover:bg-muted"
                    >
                      Merriweather ↗
                    </a>
                  )}
                </div>
              </PinnedCottonNote>
            ))}
          </div>

          {kathyDbSheets.length > 0 && (
            <div className="mt-7 rounded-2xl border border-[#bcae96] bg-[#ece3d3] p-5 shadow-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#c5b69d] pb-3">
                <h3 className="font-heading text-lg font-bold text-ink-primary">
                  On-Site Lyric &amp; Chord Teaching Sheets
                </h3>
                <span className="text-xs font-bold text-ink-secondary">
                  Documented Merriweather classroom sheets
                </span>
              </div>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {kathyDbSheets.map((sheet) => {
                  const cleanTitle = sheet.title.replace(/^[-–•\s]+/, "").trim();
                  return (
                    <Link
                      key={sheet.id}
                      href={`/songs/${sheet.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-ink-primary/25 bg-paper-note px-3.5 py-3 text-xs font-bold text-ink-primary shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-sm"
                    >
                      <span className="line-clamp-2 leading-snug text-ink-primary">{cleanTitle}</span>
                      <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                        Sheet →
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </InsetCorkPanel>
      </div>
    </div>
  );
}
