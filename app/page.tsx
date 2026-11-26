import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { WEB_ASSETS } from "@/lib/assets";
import { TEACHER_GRADE_ITEMS } from "@/components/site-navigation";
import {
  CharacterMedallion,
  InsetCorkPanel,
  PinnedCottonNote,
} from "@/components/working-wall/TactileClassroomPrimitives";

export const metadata: Metadata = {
  title: "Old MacDonald Had a School | Song-First Classroom Resources",
  description:
    "Where familiar songs become new places to learn. Practical, playful early-years classroom lessons built around the recordings of Kathy Reid-Naiman (Merriweather Records).",
};

const PLAN_FROM_LESSON_NOTES = [
  {
    title: "Know what to use",
    body: "Each grade path starts with one familiar song and shows you exactly where it fits.",
    fastener: "pushpin-green" as const,
  },
  {
    title: "Know how to use it",
    body: "Clear classroom steps and music links so any teacher can run the lesson right away.",
    fastener: "pushpin-blue" as const,
  },
  {
    title: "Know where to look next",
    body: "Move cleanly from songbook to grade path without digging through a crowded catalogue.",
    fastener: "pushpin-red" as const,
  },
] as const;

export default function HomePage() {
  const heroDiorama = WEB_ASSETS["scene-home-open-circle-canon"];

  return (
    <div className="surface-denim-wall flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* 1. ASYMMETRIC 2-COLUMN HERO ON INDIGO DENIM WORKING WALL */}
        <section
          aria-labelledby="home-hero-heading"
          className="grid items-stretch gap-7 lg:grid-cols-[0.82fr_1.18fr]"
        >
          {/* Left (~43%): Taped & Red-Pushpinned Matte Cotton Note */}
          <PinnedCottonNote
            fastener="tape"
            className="flex flex-col justify-between p-6 sm:p-8 lg:p-9"
          >
            <Image
              src="/assets/04-materials/v3/push-pin-red.png"
              alt=""
              width={28}
              height={28}
              aria-hidden
              className="pointer-events-none absolute -top-3 left-1/2 z-20 size-7 -translate-x-1/2 object-contain drop-shadow-md"
            />

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                Teacher Resources
              </p>

              <h1
                id="home-hero-heading"
                className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-tight text-ink-primary"
              >
                Where familiar songs become new places to learn.
              </h1>

              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                Practical, playful lessons built around familiar songs.
              </p>

              <hr className="my-5 border-t border-secondary/35" />

              <p className="text-xs font-extrabold uppercase tracking-wider text-secondary">
                Inside Every Grade Room:
              </p>
              <ul className="mt-2.5 flex flex-col gap-2 text-sm font-semibold text-ink-primary">
                <li className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-secondary" aria-hidden />
                  <span>Song-first circle steps</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-secondary" aria-hidden />
                  <span>Side-by-side movement cues</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-secondary" aria-hidden />
                  <span>Direct Merriweather audio links</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-dashed border-border pt-4">
              <p className="text-xs font-extrabold text-ink-primary">
                ✦ Plan from the lesson, not a catalogue.
              </p>
            </div>
          </PinnedCottonNote>

          {/* Right (~57%): Oak-Framed Open Circle Diorama Mat */}
          <div className="rounded-[20px] border-[8px] border-cork-frame-wood bg-paper-note p-4 text-ink-primary shadow-[0_14px_32px_rgba(8,20,38,0.4)] sm:p-6">
            <div className="mb-3.5 flex items-center justify-center gap-2 text-center">
              <span aria-hidden className="text-base">
                🌿
              </span>
              <h2 className="font-heading text-lg font-bold text-ink-primary sm:text-xl">
                Choose a classroom path
              </h2>
              <span aria-hidden className="text-base">
                🌿
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-cork-frame-wood/25 bg-studio-wall shadow-inner">
              <Image
                src={heroDiorama.publicPath}
                alt={heroDiorama.alt}
                width={heroDiorama.width}
                height={heroDiorama.height}
                className="aspect-[16/9] w-full object-cover"
                priority
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs font-bold text-ink-secondary">
                <span className="size-2 rounded-full bg-ink-primary" aria-hidden />
                <span className="size-2 rounded-full bg-border" aria-hidden />
                <span className="size-2 rounded-full bg-border" aria-hidden />
                <span className="ml-1">Open Circle · Farm School Yard</span>
              </div>

              <a
                href="#choose-grade"
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-extrabold tracking-wide text-ink-on-dark shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Browse Grade Resources <span aria-hidden className="ml-1.5">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. MIDDLE RECESSED OAK-FRAMED SEAMLESS CORK PINBOARD */}
        <InsetCorkPanel title="Plan from the lesson, not a catalogue">
          <div className="grid gap-5 md:grid-cols-3">
            {PLAN_FROM_LESSON_NOTES.map((note) => (
              <PinnedCottonNote
                key={note.title}
                fastener={note.fastener}
                className="flex flex-col justify-between pt-6"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink-primary">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {note.body}
                  </p>
                </div>
              </PinnedCottonNote>
            ))}
          </div>
        </InsetCorkPanel>

        {/* 3. CHOOSE A CLASSROOM GRADE (5 STITCHED WOOL-FELT REGISTER 02 CARDS) */}
        <section id="choose-grade" aria-labelledby="grade-band-heading">
          <div className="mb-5">
            <h2
              id="grade-band-heading"
              className="font-heading text-2xl font-bold text-ink-on-dark sm:text-3xl"
            >
              Choose a Classroom Grade
            </h2>
            <p className="mt-1 text-sm text-ink-on-dark/80">
              Start with the teacher leading your age group.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEACHER_GRADE_ITEMS.map((grade) => (
              <Link
                key={grade.key}
                href={grade.href}
                style={{ backgroundColor: grade.hex }}
                className="felt-stitch-card group relative flex flex-col items-center justify-between rounded-2xl p-4 pt-7 transition-transform hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-paper-note"
              >
                <span className="felt-stitch-inner" aria-hidden />

                <div className="relative z-10 my-3 flex items-center justify-center">
                  <CharacterMedallion
                    character={grade.teacherKey}
                    size={112}
                    className="size-26 transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                {/* Crisp Stitched Cream Paper Label Plate (WCAG AAA #17202A on #FDFBF7) */}
                <div className="relative z-10 mt-4 w-full rounded-xl border border-black/10 bg-paper-note px-3 py-2.5 text-center shadow-sm">
                  <p className="font-heading text-sm font-bold text-ink-primary">
                    {grade.label}
                  </p>
                  <p className="text-xs font-semibold text-ink-secondary">
                    {grade.teacherName}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. DUAL OUTBOUND SONGBOOK & JESSE NAIMAN CREATIVE STUDIO STRIP */}
        <section
          aria-label="Classroom songbook and creative studio"
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* Left: Classroom Songbook Pinned Cotton Card */}
          <PinnedCottonNote fastener="pushpin-red" className="flex flex-col justify-between p-7">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                Classroom Songbook
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-ink-primary">
                The Songbook at the Heart of Every Room
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Every lesson begins with the recorded early-years songs of Kathy Reid-Naiman (Merriweather Records). Stream directly in your classroom or open the Songbook Shelf.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://kathyreidnaiman.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-secondary px-4 py-2.5 text-xs font-extrabold text-ink-on-dark shadow-xs transition-opacity hover:opacity-95"
              >
                Listen on Merriweather / Spotify <ExternalLink className="size-3.5" aria-hidden />
              </a>
              <a
                href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-cta-barn px-4 py-2.5 text-xs font-extrabold text-ink-on-dark shadow-xs transition-opacity hover:opacity-95"
              >
                Watch on YouTube <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>
          </PinnedCottonNote>

          {/* Right: Deep Midnight-Studio Creative Direction Card */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-ink-chalk-gold/30 bg-midnight-studio p-7 text-ink-on-dark shadow-xl">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-ink-chalk-gold/35"
            />
            <div className="relative z-10">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-chalk-gold">
                Jesse Naiman Studio
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-ink-on-dark">
                Creative Direction, Visual Worlds &amp; Web
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-on-dark/80">
                Handcrafted needle-felted character worlds, stop-motion music videos, storybooks, and calm interactive web experiences by Jesse Naiman.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <Link
                href="/about#work-with-jesse"
                className="inline-flex min-h-10 items-center rounded-lg bg-paper-note px-5 py-2.5 text-xs font-extrabold text-ink-primary shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Work With Jesse <span aria-hidden className="ml-1.5">→</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
