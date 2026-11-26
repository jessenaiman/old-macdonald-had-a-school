import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { Check, Clock, ExternalLink, Music, Users } from "lucide-react";
import { CAST_ASSETS, type CastCharacterKey } from "@/lib/assets";
import type { CurriculumLesson } from "@/lib/data";
import type { LessonMetadata } from "../lib/content";
import type { GradeKey } from "../lib/grade-routes";
import { LessonPrintActions } from "./planning/LessonPrintActions";
import {
  CharacterFacePatch,
  PinnedCottonNote,
} from "./working-wall/TactileClassroomPrimitives";
import { GRADE_WORKSPACE_CONFIGS } from "./grades/grade-config";

function resolveCastKey(name: string | undefined, fallback: CastCharacterKey): CastCharacterKey {
  if (!name) return fallback;
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") as CastCharacterKey;
  return slug in CAST_ASSETS ? slug : fallback;
}

export function LessonDocument({
  Content,
  metadata,
  grade = "pre-school",
  curriculumLesson = null,
}: {
  Content: ComponentType;
  metadata: LessonMetadata;
  grade?: GradeKey;
  curriculumLesson?: CurriculumLesson | null;
}) {
  const gradeConfig = GRADE_WORKSPACE_CONFIGS[grade];
  const specialistKey = resolveCastKey(metadata.lead, gradeConfig.teacherKey);
  const specialistName = metadata.lead || gradeConfig.teacherName;
  const learnerKey = resolveCastKey(metadata.studentCharacter, gradeConfig.learnerKey);
  const learnerName = metadata.studentCharacter || gradeConfig.learnerName;

  const youtubeUrl =
    metadata.sourceMarkedVideoUrl ||
    metadata.externalResource ||
    gradeConfig.featuredSong.youtubeUrl;
  const merriweatherUrl =
    metadata.officialSourceReference || "https://kathyreidnaiman.com";
  const songTitle = metadata.sourceArtist
    ? `${metadata.title} · Kathy Reid-Naiman`
    : `${gradeConfig.featuredSong.title} · Kathy Reid-Naiman`;
  const albumLabel = metadata.sourceAlbum
    ? `Album: ${metadata.sourceAlbum}`
    : gradeConfig.featuredSong.album;

  const curriculumMaterials =
    curriculumLesson?.materials.filter((material) => material.title) ?? [];

  return (
    <article className="flex min-w-0 flex-col gap-7" data-template={metadata.template}>
      {/* TOP TAPED & PINNED MATTE COTTON LESSON HEADER CARD (Screen 3 v4) */}
      <PinnedCottonNote fastener="tape" className="p-6 sm:p-8">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-2.5 left-1/2 z-20 size-4 -translate-x-1/2 rounded-full bg-[#c93e2f] shadow-md ring-2 ring-paper-note"
        />

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_180px]">
          <div className="flex min-w-0 flex-col gap-4">
            {/* Co-Learning Mentor + Companion Pills (Show, Don't Tell — D-51) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bfe0e0] bg-[#eaf6f6] py-1 pl-1.5 pr-3 text-xs font-bold text-ink-primary">
                <CharacterFacePatch character={specialistKey} shape="circle" size={24} className="size-6" />
                <span>Lead: {specialistName}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cce5d5] bg-[#eef8f1] py-1 pl-1.5 pr-3 text-xs font-bold text-ink-primary">
                <CharacterFacePatch character={learnerKey} shape="circle" size={24} className="size-6" />
                <span>Companion: {learnerName}</span>
              </span>
            </div>

            <div>
              <h1 className="font-heading text-3xl font-bold leading-tight text-ink-primary sm:text-4xl">
                {metadata.title}
              </h1>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-secondary">
                {metadata.focus || metadata.summary}
              </p>
            </div>

            {/* Quick Metadata Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-primary">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-studio-wall-warm px-3 py-1">
                <Clock className="size-3.5 text-cork-frame-wood" aria-hidden />
                {metadata.timeEstimate || "15–20 min"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-studio-wall-warm px-3 py-1">
                <Users className="size-3.5 text-secondary" aria-hidden />
                Seated Circle &amp; Movement
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-studio-wall-warm px-3 py-1">
                <Music className="size-3.5 text-primary" aria-hidden />
                {metadata.subject}
              </span>
            </div>

            {/* Stitched Song Ribbon with Verified Outbound Links (Zero Embedded Players) */}
            <div className="mt-1 flex flex-col justify-between gap-3 rounded-xl border border-[#e5d8c3] bg-[#faf3e6] p-3.5 sm:flex-row sm:items-center print:hidden">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cork-frame-wood text-ink-on-dark shadow-xs">
                  <Music className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-cork-frame-wood">
                    Classroom Track
                  </p>
                  <p className="truncate font-heading text-sm font-bold text-ink-primary">
                    {songTitle}
                  </p>
                  <p className="truncate text-xs text-ink-secondary">{albumLabel}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-cta-barn px-3.5 py-2 text-xs font-extrabold text-ink-on-dark shadow-xs transition-opacity hover:opacity-95"
                >
                  Watch on YouTube <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <a
                  href={merriweatherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-secondary px-3.5 py-2 text-xs font-extrabold text-ink-on-dark shadow-xs transition-opacity hover:opacity-95"
                >
                  Merriweather / Spotify <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </div>

          {/* Right Specialist Full-Body Cutout */}
          <div className="mx-auto flex flex-col items-center gap-2">
            <Image
              src={CAST_ASSETS[specialistKey].fullBody}
              alt={specialistName}
              width={160}
              height={190}
              className="max-h-44 w-auto object-contain drop-shadow-md"
            />
            <span className="rounded-full border border-[#bfe0e0] bg-[#eaf6f6] px-3 py-1 text-[11px] font-extrabold text-ink-primary">
              {specialistName}
            </span>
          </div>
        </div>
      </PinnedCottonNote>

      {/* 2-COLUMN CLASSROOM BOARD: LEFT FLOW (~64%) + RIGHT CORK WORKING WALL (~36%) */}
      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1.65fr)_minmax(19rem,1fr)]">
        {/* LEFT COLUMN: CURATED LESSON FLOW ON MATTE COTTON */}
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex items-center gap-3">
            <h2 className="font-heading text-2xl font-bold text-ink-primary">Classroom Flow</h2>
            <span className="rounded-full bg-studio-wall-warm px-3 py-0.5 text-xs font-bold text-ink-secondary">
              Browser-native circle guide
            </span>
          </div>

          <div
            id="lesson-plan"
            className="note-cotton p-6 sm:p-8 prose prose-slate max-w-none font-body text-ink-primary prose-headings:font-heading prose-headings:text-ink-primary prose-h2:mt-6 prose-h2:border-b prose-h2:border-border prose-h2:pb-2 prose-h2:text-xl first:prose-h2:mt-0 prose-a:font-bold prose-a:text-primary prose-strong:text-ink-primary prose-li:marker:font-bold prose-li:marker:text-primary"
          >
            <Content />

            {curriculumMaterials.length > 0 && (
              <section className="mt-6 border-t border-border pt-4">
                <h3>Linked Songbook &amp; Curriculum Materials</h3>
                <ul>
                  {curriculumMaterials.map((material) => (
                    <li key={`${material.kind}-${material.id}`}>
                      {material.url ? (
                        <a href={material.url} target="_blank" rel="noopener noreferrer">
                          {material.title}
                        </a>
                      ) : (
                        <strong>{material.title}</strong>
                      )}
                      {material.useInPhase ? ` — ${material.useInPhase}` : ""}
                      {material.teacherRationale ? `: ${material.teacherRationale}` : ""}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: OAK-FRAMED SEAMLESS CORK TEACHER WORKING WALL */}
        <aside
          aria-label="Teacher working wall"
          className="surface-oak-cork flex flex-col gap-5 p-5 print:break-inside-avoid"
        >
          <div className="flex justify-center">
            <span className="rounded-md bg-[#5c3a1d] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-on-dark shadow-sm">
              Teacher Working Wall
            </span>
          </div>

          {/* 1. Paperclipped Get Ready · Materials Card */}
          <PinnedCottonNote fastener="paperclip" curl={false} className="pt-6">
            <h3 className="font-heading text-base font-bold text-ink-primary">
              Get Ready · Materials
            </h3>
            <ul className="mt-3 flex flex-col gap-2 text-xs leading-relaxed text-ink-primary">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-3.5 shrink-0 text-secondary" aria-hidden />
                <span>Seated circle space or open classroom rug</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-3.5 shrink-0 text-secondary" aria-hidden />
                <span>Visual cue cards, fingers, or rhythm sticks as needed</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-3.5 shrink-0 text-secondary" aria-hidden />
                <span>Kathy Reid-Naiman audio or teaching video cued on classroom device</span>
              </li>
            </ul>
          </PinnedCottonNote>

          {/* 2. Brass-Tacked Chalkboard Notice the Learning Card */}
          <div className="chalkboard-rail relative rounded-xl p-5">
            <Image
              src="/assets/04-materials/v3/brass-brad-pin.png"
              alt=""
              width={20}
              height={20}
              aria-hidden
              className="pointer-events-none absolute left-3 top-3 size-4 object-contain"
            />
            <Image
              src="/assets/04-materials/v3/brass-brad-pin.png"
              alt=""
              width={20}
              height={20}
              aria-hidden
              className="pointer-events-none absolute right-3 top-3 size-4 object-contain"
            />
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-on-dark/75">
              Notice the Learning
            </p>
            <ul className="font-hand mt-2.5 flex flex-col gap-2 text-lg leading-snug text-ink-chalk-gold">
              <li>• Joins the shared rhythm with voice, hands, or quiet watching</li>
              <li>• Anticipates the repeating musical verse or pause</li>
              <li>• Responds to a partner or group cue in the circle</li>
            </ul>
          </div>

          {/* 3. Blue-Pushpinned Canary-Yellow Ways to Adapt Sticky Note */}
          <div className="relative rotate-[0.6deg] rounded-lg bg-sticky-yellow p-4 text-ink-primary shadow-md">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#6ca6e0,#1d4b7a)] shadow-sm ring-1 ring-black/25"
            />
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-primary/75">
              Ways to Adapt
            </p>
            <p className="font-hand mt-1.5 text-lg font-bold leading-snug text-ink-primary">
              &ldquo;Offer finger pointing, card holding, or quiet tapping alongside whole-body movement so every child has an easy doorway in.&rdquo;
            </p>
          </div>
        </aside>
      </div>

      {/* BOTTOM REAL TEACHER ACTION BAR (Zero Fake Non-Saving Inputs) */}
      <div className="note-cotton flex flex-wrap items-center justify-between gap-4 px-5 py-4 print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <LessonPrintActions />
          <span className="text-xs font-semibold text-ink-secondary">
            Clean one-page browser print layout
          </span>
        </div>

        <Link
          href={`/grade/${grade}`}
          className="inline-flex min-h-10 items-center rounded-xl bg-secondary px-4 py-2 text-xs font-extrabold text-ink-on-dark shadow-xs transition-transform hover:-translate-y-0.5"
        >
          ← Back to {gradeConfig.gradeLabel} Learning Paths
        </Link>
      </div>
    </article>
  );
}
