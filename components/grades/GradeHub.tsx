import Image from "next/image";
import Link from "next/link";
import { BookOpen, CheckCircle2, Music, Sparkles } from "lucide-react";
import { CAST_ASSETS } from "@/lib/assets";
import { getAllLessons } from "@/lib/content";
import { gradeKeysForLabel, lessonHref, type GradeKey } from "@/lib/grade-routes";
import {
  CharacterFacePatch,
  CharacterMedallion,
  InsetCorkPanel,
  PinnedCottonNote,
} from "../working-wall/TactileClassroomPrimitives";
import { GRADE_WORKSPACE_CONFIGS } from "./grade-config";

const CARD_PALETTES = [
  { bg: "#2d5441", border: "#4c755e", kicker: "#f2c76e" },
  { bg: "#23436b", border: "#426694", kicker: "#f2c76e" },
  { bg: "#355843", border: "#557d64", kicker: "#f2c76e" },
  { bg: "#8c3d3b", border: "#b05a57", kicker: "#f6df87" },
] as const;

export async function GradeHub({
  grade,
  tagline,
}: {
  grade: GradeKey;
  tagline?: string;
}) {
  const config = GRADE_WORKSPACE_CONFIGS[grade];
  const lessons = (await getAllLessons())
    .filter((lesson) => gradeKeysForLabel(lesson.metadata.grade).includes(grade))
    .map((lesson) => ({
      slug: lesson.metadata.slug,
      title: lesson.metadata.title,
      subject: lesson.metadata.subject,
      category: lesson.metadata.category,
      summary: lesson.metadata.summary,
      focus: lesson.metadata.focus,
      timeEstimate: lesson.metadata.timeEstimate || "15 min",
      href: lessonHref(lesson.metadata, grade),
      hasVideo: Boolean(lesson.metadata.sourceMarkedVideoUrl),
    }))
    // Put music/song-anchored lessons first so teachers start with a song!
    .sort((a, b) => Number(b.hasVideo) - Number(a.hasVideo) || a.title.localeCompare(b.title));

  const primaryPaths = lessons.slice(0, 4);
  const additionalPaths = lessons.slice(4);

  return (
    <div className="surface-studio-linen flex flex-1 flex-col" data-grade={grade}>
      <div className="border-b border-border bg-paper-note/80 py-2.5">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-ink-secondary sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: config.hex }}
              aria-hidden
            />
            <strong className="font-heading text-sm text-ink-primary">
              {config.roomCode} · {config.gradeLabel} Room
            </strong>
          </div>
          <span className="inline-flex items-center gap-2">
            <CharacterFacePatch character={config.teacherKey} shape="circle" size={22} className="size-5.5" />
            <CharacterFacePatch character={config.learnerKey} shape="circle" size={22} className="size-5.5" />
            <span>{config.academicLead}</span>
          </span>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        {/* LEFT CHALKBOARD PINE VERTICAL RAIL */}
        <aside
          aria-label={`${config.gradeLabel} classroom rail`}
          className="chalkboard-rail relative flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-5 lg:sticky lg:top-24 lg:w-[260px]"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-white/25"
          />

          <div className="relative z-10 flex flex-col">
            <div className="flex flex-col items-center border-b border-white/15 pb-5 text-center">
              <div className="mb-3 rounded-full bg-paper-note p-1 shadow-lg">
                <CharacterMedallion character={config.teacherKey} size={80} className="size-20" />
              </div>
              <h2 className="font-heading text-xl font-bold text-ink-on-dark">{config.gradeLabel}</h2>
              <p className="mt-0.5 text-xs font-semibold text-ink-on-dark/85">
                {config.roomCode}
                {config.ageBadge ? ` · ${config.ageBadge}` : ""}
              </p>
              <span className="mt-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-chalk-gold">
                {config.academicLead}
              </span>
            </div>

            <p className="mt-4 px-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-on-dark/80">
              {config.gradeLabel} Room
            </p>
            <nav className="mt-2 flex flex-col gap-1" aria-label={`${config.gradeLabel} sections`}>
              {[
                ["01", "Overview", "#overview"],
                ["02", "Learning Paths", "#learning-paths"],
                ["03", "Daily Board & Song", "#daily-board"],
                ["04", "Songbook Shelf", "/songs"],
              ].map(([num, label, href], idx) => (
                <Link
                  key={label}
                  href={href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                    idx === 0
                      ? "bg-white/15 text-ink-on-dark"
                      : "text-ink-on-dark/80 hover:bg-white/10 hover:text-ink-on-dark"
                  }`}
                >
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-black text-ink-chalk-gold">
                    {num}
                  </span>
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Pinned Canary-Yellow Sticky Reminder */}
          <div className="relative z-10 mt-6 -rotate-1 rounded-lg bg-sticky-yellow p-4 text-ink-primary shadow-md">
            <span
              aria-hidden
              className="absolute -top-2 left-1/2 size-3.5 -translate-x-1/2 rounded-full bg-[#c93e2f] shadow-xs ring-1 ring-black/20"
            />
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-primary/75">
              Planning Reminder
            </p>
            <p className="font-hand mt-1 text-lg font-bold leading-snug text-ink-primary">
              &ldquo;{config.reminderQuote}&rdquo;
            </p>
          </div>
        </aside>

        {/* MAIN SUNLIT LINEN WORKSPACE */}
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          {/* HERO WELCOME COTTON CARD */}
          <section id="overview">
            <PinnedCottonNote
              fastener="tape"
              className="grid items-center gap-6 overflow-hidden p-6 sm:p-8 md:grid-cols-[1.35fr_0.65fr]"
            >
              <div className="flex flex-col items-start gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-studio-wall-warm px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-primary">
                    Morning Circle Overview
                  </span>
                  {config.ageBadge && (
                    <span className="rounded-md border border-border bg-paper-note px-2.5 py-1 text-[11px] font-bold text-ink-secondary">
                      {config.ageBadge}
                    </span>
                  )}
                </div>

                <h1 className="font-heading text-3xl font-bold leading-[1.12] text-ink-primary sm:text-4xl">
                  {config.headline}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-ink-secondary">
                  {tagline || config.subcopy}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href={config.featuredSong.lessonHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-extrabold text-ink-on-dark shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    Start With a Song <span aria-hidden>→</span>
                  </Link>
                  <a
                    href="#learning-paths"
                    className="inline-flex min-h-11 items-center rounded-xl border border-border bg-studio-wall px-5 py-2.5 text-sm font-bold text-ink-primary transition-colors hover:bg-studio-wall-warm"
                  >
                    Browse Learning Paths
                  </a>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Music className="size-3.5 text-secondary" aria-hidden />
                    Kathy Reid-Naiman Audio
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-primary" aria-hidden />
                    {config.academicLead}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="size-3.5 text-primary" aria-hidden />
                    {lessons.length} Ready-to-Lead Guides
                  </span>
                </div>
              </div>

              {/* Grade Host Full-Body Cutout */}
              <div className="relative mx-auto flex size-52 items-center justify-center rounded-full bg-studio-wall-warm/85 p-4 shadow-inner sm:size-60">
                <Image
                  src={CAST_ASSETS[config.teacherKey].fullBody}
                  alt={`${config.gradeLabel} illustrated character`}
                  width={240}
                  height={240}
                  className="max-h-52 w-auto object-contain drop-shadow-md"
                  priority
                />
              </div>
            </PinnedCottonNote>
          </section>

          {/* 2x2 STITCHED FELT LEARNING PATH CARDS WITH PAIRED LEARNER COMPANIONS */}
          <section id="learning-paths" aria-labelledby="paths-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                  Classroom Curriculum
                </p>
                <h2 id="paths-heading" className="font-heading text-2xl font-bold text-ink-primary sm:text-3xl">
                  Learning Paths for {config.gradeLabel}
                </h2>
              </div>
              <span className="text-xs font-bold text-ink-secondary">
                {lessons.length} curated {lessons.length === 1 ? "guide" : "guides"}
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {primaryPaths.map((item, idx) => {
                const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
                const companionKey =
                  idx === 0
                    ? config.peekCompanions[0]
                    : idx === 1
                      ? config.peekCompanions[1]
                      : idx === 3
                        ? config.peekCompanions[2]
                        : undefined;

                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                    className="felt-stitch-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 p-6 text-ink-on-dark transition-transform hover:-translate-y-1"
                  >
                    <span className="felt-stitch-inner" aria-hidden />

                    {companionKey && (
                      <Image
                        src={CAST_ASSETS[companionKey].fullBody}
                        alt=""
                        width={76}
                        height={76}
                        aria-hidden
                        className="pointer-events-none absolute right-3 top-3 z-20 h-18 w-auto object-contain drop-shadow-lg transition-transform group-hover:scale-105"
                      />
                    )}

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center gap-2 pr-20">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-ink-on-dark/80">
                          Path 0{idx + 1} · {item.subject}
                        </span>
                        <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-bold text-ink-on-dark">
                          {item.timeEstimate}
                        </span>
                      </div>

                      <h3 className="mt-3 pr-18 font-heading text-xl font-bold leading-snug text-ink-on-dark sm:text-2xl">
                        {item.title}
                      </h3>

                      <p
                        style={{ color: palette.kicker }}
                        className="mt-1 text-xs font-extrabold uppercase tracking-wide"
                      >
                        {item.category}
                      </p>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-on-dark/90">
                        {item.summary}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 flex items-end justify-between gap-4 border-t border-white/15 pt-3 text-xs font-bold">
                      <span className="line-clamp-2 leading-snug text-ink-on-dark/85">{item.focus}</span>
                      <span className="shrink-0 uppercase tracking-wider text-ink-on-dark group-hover:underline">
                        View Path →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {additionalPaths.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                  More Ready-to-Lead {config.gradeLabel} Lessons
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {additionalPaths.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="note-cotton note-cotton-curl group flex flex-col justify-between p-4 transition-transform hover:-translate-y-0.5"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-secondary">
                          {item.subject}
                        </span>
                        <h4 className="mt-1 font-heading text-base font-bold leading-snug text-ink-primary group-hover:text-primary">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                          {item.summary}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center text-xs font-extrabold text-primary">
                        Open Lesson Guide →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* BOTTOM RECESSED OAK-FRAMED SEAMLESS CORK TEACHER'S DAILY BOARD */}
          <div id="daily-board">
            <InsetCorkPanel
              title={`${config.gradeLabel} Teacher's Daily Board`}
              subtitle="Song audio, circle prep, and a note from your room lead"
            >
              <div className="grid gap-5 md:grid-cols-3">
                {/* Note 1: This Week's Song */}
                <PinnedCottonNote fastener="pushpin-blue" className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-ink-secondary">
                      <span>This Week&apos;s Song</span>
                      <span className="text-primary">Merriweather</span>
                    </div>
                    <h3 className="mt-2 font-heading text-xl font-bold text-ink-primary">
                      {config.featuredSong.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-secondary">{config.featuredSong.album}</p>
                    <div className="mt-3 rounded-lg bg-studio-wall px-3 py-2 text-xs font-bold text-ink-primary">
                      Focus: {config.featuredSong.focus}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={config.featuredSong.merriweatherUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-lg bg-secondary px-3 py-2 text-xs font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                    >
                      Listen on Merriweather / Spotify ↗
                    </a>
                    <a
                      href={config.featuredSong.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-lg bg-cta-barn px-3 py-2 text-xs font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                    >
                      Watch on YouTube ↗
                    </a>
                  </div>
                </PinnedCottonNote>

                {/* Note 2: Before Circle Checklist */}
                <PinnedCottonNote fastener="pushpin-green" className="flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-secondary">
                      Before Morning Circle
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-ink-primary">
                      Circle Setup Checklist
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2.5 text-xs leading-relaxed text-ink-primary">
                      {config.setupChecklist.map((step) => (
                        <li key={step} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 border-t border-border pt-2.5 text-[11px] font-semibold text-ink-secondary">
                    Estimated prep: 4 minutes
                  </p>
                </PinnedCottonNote>

                {/* Note 3: Circle Teaching Tip */}
                <PinnedCottonNote fastener="pushpin-red" className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-secondary">
                        Circle Teaching Tip
                      </p>
                      <CharacterFacePatch
                        character={config.teacherKey}
                        shape="circle"
                        size={28}
                        className="size-7"
                      />
                    </div>
                    <blockquote className="mt-4 text-center font-heading text-lg italic leading-relaxed text-ink-primary">
                      &ldquo;{config.teacherNoteQuote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="mt-4 border-t border-border pt-2.5 text-right">
                    <p className="text-xs font-extrabold text-secondary">{config.gradeLabel} Guide</p>
                    <p className="text-[11px] text-ink-secondary">
                      {config.roomCode} · Morning Circle Practice
                    </p>
                  </div>
                </PinnedCottonNote>
              </div>
            </InsetCorkPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
