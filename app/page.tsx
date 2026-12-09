import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ExternalLink,
  Footprints,
  Headphones,
  Mic,
  Music,
  Play,
} from "lucide-react";
import {
  CAST_ASSETS,
  REGISTER_02_HEX,
  WEB_ASSETS,
  type CastCharacterKey,
  type WebAssetSlotKey,
} from "@/lib/assets";
import { getGradeTopics } from "@/lib/data";
import { GRADE_KEYS } from "@/lib/grade-routes";
import {
  CharacterFacePatch,
  InsetPinboardPanel,
  PinnedCottonNote,
} from "@/components/working-wall/TactileClassroomPrimitives";

export const metadata: Metadata = {
  title: "Old MacDonald Had a School | Early-Years Songs & Classroom Lessons",
  description:
    "Where familiar songs become new places to learn. Discover Kathy Reid-Naiman recordings on YouTube and Merriweather Records paired with song-first early-years lessons and printable sheets.",
};

interface FeaturedSongNote {
  readonly title: string;
  readonly summary: string;
  readonly grades: readonly string[];
  readonly characterKey: CastCharacterKey;
  readonly feltHex: string;
  readonly youtubeUrl: string;
  readonly lessonHref: string;
}

const NEW_THIS_WEEK_NOTES: readonly FeaturedSongNote[] = [
  {
    title: "Old MacDonald Had a Band",
    summary: "Explore classroom instruments, steady beat, and counting together.",
    grades: ["K", "1", "2"],
    characterKey: "old-macdonald",
    feltHex: REGISTER_02_HEX["old-macdonald"],
    youtubeUrl: "https://www.youtube.com/watch?v=cadY2_t5gAU",
    lessonHref: "/grade/kindergarten/barnyard-count-along",
  },
  {
    title: "Over in the Meadow",
    summary: "Count along with meadow animals through gentle cumulative rhyme.",
    grades: ["Pre", "K", "1"],
    characterKey: "miss-maisy",
    feltHex: REGISTER_02_HEX["miss-maisy"],
    youtubeUrl: "https://www.youtube.com/watch?v=zuVsgsEaZ94",
    lessonHref: "/grade/pre-school/over-in-the-meadow",
  },
  {
    title: "Here's a Bunny",
    summary: "Quiet fingerplay listening followed by joyful hopping on the cue.",
    grades: ["1", "2"],
    characterKey: "hopper",
    feltHex: REGISTER_02_HEX["miss-hayley"],
    youtubeUrl: "https://www.youtube.com/watch?v=3pcNSRUXkEc",
    lessonHref: "/grade/grade-one/ask-and-answer-questions-about-key-details-in-a-text-read-aloud",
  },
] as const;

interface QuickSongRow {
  readonly title: string;
  readonly characterKey: CastCharacterKey;
  readonly feltHex: string;
  readonly youtubeUrl: string;
  readonly secondaryHref: string;
  readonly secondaryLabel: string;
}

const SONGS_TO_REPEAT: readonly QuickSongRow[] = [
  {
    title: "Ten Little Candles",
    characterKey: "rusty",
    feltHex: REGISTER_02_HEX["mr-rusty"],
    youtubeUrl: "https://www.youtube.com/watch?v=5Ho9aiPIlMI",
    secondaryHref: "/grade/kindergarten/barnyard-count-along",
    secondaryLabel: "Lesson",
  },
  {
    title: "Dig a Little Hole",
    characterKey: "scout",
    feltHex: REGISTER_02_HEX["miss-maisy"],
    youtubeUrl: "https://www.youtube.com/watch?v=qrMbXZSoSmk",
    secondaryHref: "/grade/pre-school/dig-a-little-hole",
    secondaryLabel: "Lesson",
  },
] as const;

const FRESH_RECORDINGS: readonly QuickSongRow[] = [
  {
    title: "Minnows In The Georgian Bay",
    characterKey: "puddles",
    feltHex: REGISTER_02_HEX["mr-puddles"],
    youtubeUrl: "https://www.youtube.com/watch?v=nSNlARCcY_4",
    secondaryHref: "https://kathyreidnaiman.com",
    secondaryLabel: "Merriweather",
  },
  {
    title: "Plant Your Seeds With Care",
    characterKey: "sam",
    feltHex: REGISTER_02_HEX["mr-sam"],
    youtubeUrl: "https://www.youtube.com/watch?v=-gAhTPp4E7w",
    secondaryHref: "/grade/pre-school/plant-your-seeds-with-care",
    secondaryLabel: "Lesson",
  },
] as const;

interface SubjectBoardSpec {
  readonly title: string;
  readonly characterKey: CastCharacterKey;
  readonly iconKey: WebAssetSlotKey;
  readonly paperClass: string;
  readonly href: string;
  readonly fastener: "pushpin-red" | "pushpin-blue" | "pushpin-green" | "tape" | "paperclip";
  readonly bullets: readonly string[];
  readonly matchSubjects: readonly string[];
}

const SUBJECT_BOARDS: readonly SubjectBoardSpec[] = [
  {
    title: "Music & Dance",
    characterKey: "mr-rusty",
    iconKey: "icon-subject-music-dance",
    paperClass: "note-paper-lined",
    href: "/grade/kindergarten",
    fastener: "pushpin-red",
    bullets: [
      "Steady beat & rhythm circles",
      "Classroom instrument exploration",
      "Movement & freeze-dance games",
    ],
    matchSubjects: ["Music & Arts", "Gross Motor & Movement"],
  },
  {
    title: "Science & Arts",
    characterKey: "mr-puddles",
    iconKey: "icon-subject-art-photography",
    paperClass: "note-paper-sage",
    href: "/grade/grade-one",
    fastener: "paperclip",
    bullets: [
      "Seed germination & garden logs",
      "Weather watching & sky collage",
      "Natural observation & noticing",
    ],
    matchSubjects: ["Science & Nature"],
  },
  {
    title: "Math & Building",
    characterKey: "mr-sam",
    iconKey: "icon-subject-math-building",
    paperClass: "note-paper-grid",
    href: "/grade/grade-two",
    fastener: "pushpin-blue",
    bullets: [
      "Counting songs & number lines",
      "Pattern paths with barn blocks",
      "Sorting, grouping & measuring",
    ],
    matchSubjects: ["Math & Numeracy"],
  },
  {
    title: "Literacy & Drama",
    characterKey: "miss-hayley",
    iconKey: "icon-subject-drama-storytelling",
    paperClass: "note-paper-rose",
    href: "/grade/grade-one",
    fastener: "tape",
    bullets: [
      "Rhyme & syllable clapping",
      "Story retelling & expressive voice",
      "Letter sounds through song",
    ],
    matchSubjects: ["Literacy & Phonics", "Language & Vocabulary", "Language & Literacy"],
  },
  {
    title: "Early Learning & Songs",
    characterKey: "miss-puddles",
    iconKey: "icon-subject-early-learning",
    paperClass: "note-paper-warm",
    href: "/grade/daycare",
    fastener: "pushpin-green",
    bullets: [
      "Fingerplays & transition songs",
      "Sensory cues & animal voices",
      "Gentle morning circle routines",
    ],
    matchSubjects: ["Fine Motor Skills", "Classroom Routine & Approaches to Learning"],
  },
  {
    title: "Community & Care",
    characterKey: "miss-maisy",
    iconKey: "icon-subject-community-leadership",
    paperClass: "bg-paper-note",
    href: "/grade/pre-school",
    fastener: "pushpin-red",
    bullets: [
      "Sharing & turn-taking circles",
      "Self-regulation & restful transitions",
      "Healthy routines & helper habits",
    ],
    matchSubjects: [
      "Social-Emotional Learning (SEL)",
      "Physical Health & Development",
      "Self-Regulation",
      "Calm Down, Rest & Mindfulness",
    ],
  },
] as const;

const SAMPLE_WORKSHEETS = [
  {
    title: "The Pattern Path · Clap Your Hands",
    gradeTag: "Math & Rhythm",
    caption: "Echo clapping, steady beat cues, and fast-to-slow pattern choices.",
    imagePath: "/worksheets/clap-your-hands-2.webp",
    downloadName: "clap-your-hands-pattern-path-worksheet.webp",
    lessonHref: "/grade/pre-school/clap-your-hands-2",
    youtubeUrl: "https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ",
  },
  {
    title: "Follow the Duckling",
    gradeTag: "Daycare · Listening",
    caption: "Name farm sounds together and trace a cheerful path around the pond.",
    imagePath: "/worksheets/follow-the-duckling.webp",
    downloadName: "follow-the-duckling-worksheet.webp",
    lessonHref: "/grade/daycare/follow-the-duckling",
    youtubeUrl: "https://www.youtube.com/watch?v=FQ6uTMik6us",
  },
  {
    title: "Plant Your Seeds With Care",
    gradeTag: "Preschool · Garden",
    caption: "Sequence fingerplay steps and observe weekly garden sprout growth.",
    imagePath: "/worksheets/plant-your-seeds-with-care.webp",
    downloadName: "plant-your-seeds-with-care-worksheet.webp",
    lessonHref: "/grade/pre-school/plant-your-seeds-with-care",
    youtubeUrl: "https://www.youtube.com/watch?v=-gAhTPp4E7w",
  },
] as const;

function countTopicsBySubject(): Map<string, number> {
  const seenBySubject = new Map<string, Set<number>>();
  for (const grade of GRADE_KEYS) {
    for (const topic of getGradeTopics(grade)) {
      if (!topic.subject) continue;
      const set = seenBySubject.get(topic.subject) ?? new Set<number>();
      set.add(topic.id);
      seenBySubject.set(topic.subject, set);
    }
  }
  const counts = new Map<string, number>();
  for (const [subject, ids] of seenBySubject.entries()) {
    counts.set(subject, ids.size);
  }
  return counts;
}

export default function HomePage() {
  const heroDiorama = WEB_ASSETS["scene-home-open-circle-canon"];
  const schoolScene = WEB_ASSETS["scene-oldmac-school"];
  const subjectCounts = countTopicsBySubject();

  return (
    <div className="surface-studio-linen flex flex-1 flex-col">
      {/* 1. HERO SECTION ON SUNLIT STUDIO LINEN */}
      <section aria-labelledby="home-hero-heading" className="w-full py-8 sm:py-11">
        <div className="mx-auto grid w-full max-w-[1360px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column (6 cols): Editorial Headline + Red-Margin Lined Notebook Card */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div>
              <h1
                id="home-hero-heading"
                className="font-heading text-[clamp(2rem,3.3vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-primary"
              >
                Where familiar songs become{" "}
                <span className="text-cta-barn">new places</span> to learn.
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                Start a Kathy Reid-Naiman recording on YouTube or Merriweather Records, then grab the matching classroom lesson and sheet right below.
              </p>
            </div>

            {/* Red-Margin Lined Notebook Card */}
            <div className="notebook-lined-sheet overflow-visible">
              <Image
                src="/assets/04-materials/v3/masking-tape-strip.png"
                alt=""
                width={84}
                height={28}
                loading="eager"
                style={{ width: "80px", height: "auto" }}
                aria-hidden
                className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-1 object-contain opacity-95 drop-shadow-xs"
              />

              <div className="ml-6 border-l-2 border-thread-red/85 pb-5 pl-6 pr-5 pt-7 sm:ml-8 sm:pl-8 sm:pr-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-heading text-base font-bold text-primary sm:text-lg">
                    New this week
                  </span>
                  <span className="rounded-full border border-secondary/20 bg-[#e3efe8] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-secondary">
                    Best for
                  </span>
                </div>

                <div className="space-y-3.5">
                  {NEW_THIS_WEEK_NOTES.map((item, idx) => (
                    <div
                      key={item.title}
                      className={
                        idx < NEW_THIS_WEEK_NOTES.length - 1
                          ? "border-b border-dashed border-border pb-3.5"
                          : "pb-1"
                      }
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden
                            style={{ backgroundColor: item.feltHex }}
                            className="h-9 w-1.5 shrink-0 rounded-full"
                          />
                          <CharacterFacePatch
                            character={item.characterKey}
                            shape="circle"
                            size={34}
                            className="size-8.5 shrink-0"
                          />
                          <div>
                            <h2 className="font-heading text-sm font-bold text-ink-primary sm:text-[15px]">
                              {item.title}
                            </h2>
                            <p className="mt-0.5 text-xs leading-snug text-ink-secondary sm:text-[13px]">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1 pt-0.5">
                          {item.grades.map((g) => (
                            <span
                              key={g}
                              className="rounded border border-ink-primary/20 bg-paper-note px-1.5 py-0.5 text-[11px] font-extrabold text-ink-primary"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-[52px]">
                        <a
                          href={item.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold text-ink-on-dark transition-colors hover:bg-denim-indigo-deep"
                        >
                          <Play className="size-3 fill-current" aria-hidden />
                          <span>Watch</span>
                        </a>
                        <Link
                          href={item.lessonHref}
                          className="inline-flex items-center rounded-full border border-ink-primary/20 bg-paper-note px-3 py-1 text-[11px] font-bold text-ink-primary transition-colors hover:bg-studio-wall-warm"
                        >
                          Lesson guide
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3">
                  <Link
                    href="/grade/kindergarten"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:underline underline-offset-4 sm:text-sm"
                  >
                    <span>See all new lessons</span>
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <Link
                    href="/songs"
                    className="text-xs font-extrabold text-secondary hover:underline underline-offset-4"
                  >
                    Open Songbook →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Framed Sunlit Open Circle Scene */}
          <div className="lg:col-span-6">
            <div className="note-cotton relative rounded-2xl p-4 sm:p-5">
              <div className="overflow-hidden rounded-xl border border-border bg-studio-wall-warm">
                <Image
                  src={heroDiorama.publicPath}
                  alt={heroDiorama.alt}
                  width={heroDiorama.width}
                  height={heroDiorama.height}
                  className="aspect-[16/10] w-full object-cover"
                  priority
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs font-bold text-ink-secondary">
                  Songs, movement &amp; circle time together
                </span>
                <Link
                  href="/songs"
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:underline underline-offset-4"
                >
                  <span>Explore all 21 recordings</span>
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BINDER-CLIPPED SONGBOOK QUICK-PLAY STRIP */}
      <section
        id="songbook-strip"
        aria-label="Quick classroom songbook links"
        className="w-full border-y border-dashed border-border bg-paper-note/65 py-10"
      >
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl border border-border bg-paper-note px-5 pb-6 pt-9 shadow-sm sm:px-7">
            {/* Dark Metal Binder Clip */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-4 left-1/2 flex -translate-x-1/2 flex-col items-center"
            >
              <div className="h-3.5 w-8 rounded-t-full border-2 border-ink-primary bg-transparent" />
              <div className="flex h-4.5 w-12 items-center justify-center rounded-sm bg-ink-primary shadow-sm">
                <span className="h-0.5 w-8 bg-paper-note/90" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0">
              {/* Left Half: Songs to repeat */}
              <div className="md:border-r-2 md:border-dashed md:border-thread-red/75 md:pr-8">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h2 className="font-heading text-base font-bold text-primary">
                    Songs to repeat
                  </h2>
                  <span className="text-xs font-bold text-ink-secondary">
                    Classroom Favorites
                  </span>
                </div>

                <div className="space-y-3">
                  {SONGS_TO_REPEAT.map((song) => (
                    <div
                      key={song.title}
                      style={{ borderLeftColor: song.feltHex }}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink-primary/15 border-l-4 bg-studio-wall/75 px-3.5 py-3"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <CharacterFacePatch
                          character={song.characterKey}
                          shape="circle"
                          size={34}
                          className="size-8.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-body text-sm font-bold text-ink-primary">
                            {song.title}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-ink-secondary">
                            <span className="inline-flex items-center gap-1">
                              <Headphones className="size-3" aria-hidden /> Listen
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Footprints className="size-3" aria-hidden /> Move
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Music className="size-3" aria-hidden /> Hum
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Mic className="size-3" aria-hidden /> Sing
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <a
                          href={song.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${song.title} on YouTube`}
                          className="inline-flex items-center gap-1 rounded-full bg-cta-barn px-3 py-1.5 text-[11px] font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                        >
                          <Play className="size-3 fill-current" aria-hidden />
                          <span>YouTube</span>
                        </a>
                        <Link
                          href={song.secondaryHref}
                          className="inline-flex items-center rounded-full border border-ink-primary/20 bg-paper-note px-3 py-1.5 text-[11px] font-bold text-ink-primary hover:bg-studio-wall-warm"
                        >
                          {song.secondaryLabel} →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Half: Fresh recordings */}
              <div className="flex flex-col justify-between md:pl-8">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h2 className="font-heading text-base font-bold text-primary">
                      Fresh recordings &amp; circle tunes
                    </h2>
                    <span className="text-xs font-bold text-secondary">
                      Kathy Reid-Naiman
                    </span>
                  </div>

                  <div className="space-y-3">
                    {FRESH_RECORDINGS.map((song) => (
                      <div
                        key={song.title}
                        style={{ borderLeftColor: song.feltHex }}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink-primary/15 border-l-4 bg-studio-wall/75 px-3.5 py-3"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <CharacterFacePatch
                            character={song.characterKey}
                            shape="circle"
                            size={34}
                            className="size-8.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-body text-sm font-bold text-ink-primary">
                              {song.title}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-ink-secondary">
                              <span className="inline-flex items-center gap-1">
                                <Headphones className="size-3" aria-hidden /> Listen
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Footprints className="size-3" aria-hidden /> Move
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Music className="size-3" aria-hidden /> Hum
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Mic className="size-3" aria-hidden /> Sing
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <a
                            href={song.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${song.title} on YouTube`}
                            className="inline-flex items-center gap-1 rounded-full bg-cta-barn px-3 py-1.5 text-[11px] font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                          >
                            <Play className="size-3 fill-current" aria-hidden />
                            <span>YouTube</span>
                          </a>
                          {song.secondaryHref.startsWith("http") ? (
                            <a
                              href={song.secondaryHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold text-ink-on-dark hover:opacity-95"
                            >
                              <span>{song.secondaryLabel}</span>
                              <ExternalLink className="size-3" aria-hidden />
                            </a>
                          ) : (
                            <Link
                              href={song.secondaryHref}
                              className="inline-flex items-center rounded-full border border-ink-primary/20 bg-paper-note px-3 py-1.5 text-[11px] font-bold text-ink-primary hover:bg-studio-wall-warm"
                            >
                              {song.secondaryLabel} →
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 text-right">
                  <Link
                    href="/songs"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:underline underline-offset-4 sm:text-sm"
                  >
                    <span>Browse Full Songbook</span>
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE LESSONS BY SUBJECT — DARK PINE FELT PINBOARD */}
      <section aria-label="Lessons organized by subject" className="w-full py-11">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <InsetPinboardPanel
            title="Explore Lessons by Subject"
            subtitle="Choose a subject board to browse ready-to-lead circle activities and guides"
            badgeText="6 Subject Areas"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SUBJECT_BOARDS.map((card) => {
                const count = card.matchSubjects.reduce(
                  (sum, subj) => sum + (subjectCounts.get(subj) ?? 0),
                  0,
                );
                const accentHex = REGISTER_02_HEX[card.characterKey];
                const subjectIcon = WEB_ASSETS[card.iconKey];

                return (
                  <PinnedCottonNote
                    key={card.title}
                    fastener={card.fastener}
                    curl={false}
                    className={`flex flex-col justify-between p-5 pt-6 transition-transform hover:-translate-y-0.5 ${card.paperClass}`}
                  >
                    <div>
                      <span
                        aria-hidden
                        style={{ backgroundColor: accentHex }}
                        className="mb-3.5 block h-1.5 w-full rounded-full"
                      />

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <Image
                            src={CAST_ASSETS[card.characterKey].clothBadge}
                            alt=""
                            width={48}
                            height={48}
                            aria-hidden
                            className="size-12 shrink-0 rounded-full border border-border bg-paper-note object-contain p-0.5 shadow-xs"
                          />
                          <div className="min-w-0">
                            <h3 className="font-heading text-base font-bold text-primary">
                              {card.title}
                            </h3>
                            <p className="text-xs font-bold text-ink-secondary">
                              {count > 0 ? `${count} Curriculum Topics` : "Curated Lessons"}
                            </p>
                          </div>
                        </div>

                        <Image
                          src={subjectIcon.publicPath}
                          alt=""
                          width={38}
                          height={38}
                          aria-hidden
                          className="size-9.5 shrink-0 object-contain drop-shadow-xs"
                        />
                      </div>

                      <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-primary/85 sm:text-[13px]">
                        {card.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-dashed border-ink-primary/20 pt-3">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:underline underline-offset-4"
                      >
                        <span>Browse {card.title}</span>
                        <ArrowRight className="size-3.5" aria-hidden />
                      </Link>
                    </div>
                  </PinnedCottonNote>
                );
              })}
            </div>
          </InsetPinboardPanel>
        </div>
      </section>

      {/* 4. SAMPLE PRINTABLE CLASSROOM SHEETS STRIP */}
      <section
        aria-labelledby="worksheets-heading"
        className="surface-oatmeal-felt w-full border-y border-dashed border-border py-11"
      >
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="worksheets-heading" className="font-heading text-2xl font-bold text-primary">
                Sample Printable Classroom Sheets
              </h2>
              <p className="mt-1 text-xs font-semibold text-ink-secondary sm:text-sm">
                Pre-made illustrated activity sheets ready to print or pair with morning circle
              </p>
            </div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-secondary">
              Ready for the Classroom Printer
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_WORKSHEETS.map((sheet) => (
              <article
                key={sheet.title}
                className="flex flex-col justify-between rounded-2xl border border-ink-primary/15 bg-paper-note p-4 shadow-sm"
              >
                <div>
                  <div className="mb-3.5 overflow-hidden rounded-xl border border-border bg-studio-wall">
                    <Image
                      src={sheet.imagePath}
                      alt={`${sheet.title} illustrated classroom worksheet preview`}
                      width={520}
                      height={340}
                      loading="eager"
                      className="h-44 w-full object-cover"
                    />
                  </div>

                  <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="text-secondary">{sheet.gradeTag}</span>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-primary">
                      Printable Sheet
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-bold text-ink-primary">
                    {sheet.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                    {sheet.caption}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-3">
                  <Link
                    href={sheet.lessonHref}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-extrabold text-ink-on-dark transition-colors hover:bg-denim-indigo-deep"
                  >
                    <span>Open Lesson Sheet</span>
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <a
                    href={sheet.imagePath}
                    download={sheet.downloadName}
                    aria-label={`Download ${sheet.title} sheet image`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-ink-primary/20 bg-studio-wall px-3 py-2 text-xs font-bold text-ink-primary transition-colors hover:bg-studio-wall-warm"
                  >
                    <ArrowDownToLine className="size-3.5" aria-hidden />
                    <span>Save</span>
                  </a>
                  <a
                    href={sheet.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-cta-barn/30 bg-studio-wall px-3 py-2 text-xs font-bold text-cta-barn transition-colors hover:bg-studio-wall-warm"
                  >
                    <span>Watch</span>
                    <ExternalLink className="size-3" aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COHESIVE CLOSING SONGBOOK & STORY BAND */}
      <section aria-label="Listen and explore the schoolhouse" className="w-full py-12">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="surface-denim-wall relative grid items-center gap-8 overflow-hidden rounded-3xl border border-ink-chalk-gold/25 p-7 shadow-xl sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-2.5 rounded-2xl border border-dashed border-paper-note/20"
            />

            <div className="relative z-10 flex flex-col gap-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-chalk-gold">
                Kathy Reid-Naiman · Merriweather Records
              </p>
              <h2 className="font-heading text-2xl font-bold leading-snug text-ink-on-dark sm:text-3xl">
                The Songbook at the Heart of Every Room
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#e3edfc] sm:text-base">
                Warm, acoustic early-years recordings paired with calm classroom guides and illustrated visual worlds by Jesse Naiman — ready for morning circle, transitions, and shared play.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#f6af32] px-5 py-2.5 text-xs font-extrabold text-[#0b1117] shadow-sm transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <Play className="size-3.5 fill-current" aria-hidden />
                  <span>Watch on YouTube</span>
                </a>
                <a
                  href="https://kathyreidnaiman.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper-note px-5 py-2.5 text-xs font-extrabold text-primary shadow-sm transition-colors hover:bg-studio-wall sm:text-sm"
                >
                  <span>Merriweather Records</span>
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-paper-note/40 px-4 py-2.5 text-xs font-bold text-ink-on-dark transition-colors hover:bg-white/10 sm:text-sm"
                >
                  <span>About This Project</span>
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </div>

            <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-paper-note/80 bg-midnight-studio shadow-lg">
              <Image
                src={schoolScene.publicPath}
                alt={schoolScene.alt}
                width={schoolScene.width}
                height={schoolScene.height}
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
