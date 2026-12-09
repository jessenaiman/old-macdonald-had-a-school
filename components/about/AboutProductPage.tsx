import Image from "next/image";
import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { WEB_ASSETS, type CastCharacterKey } from "@/lib/assets";
import {
  CharacterMedallion,
  InsetCorkPanel,
  PinnedCottonNote,
} from "@/components/working-wall/TactileClassroomPrimitives";

interface GuideRoomEntry {
  readonly key: CastCharacterKey;
  readonly heading: string;
  readonly subtitle: string;
  readonly hex: string;
  readonly pinColor: string;
}

const FARM_SCHOOL_ROOMS: readonly GuideRoomEntry[] = [
  {
    key: "miss-puddles",
    heading: "Daycare",
    subtitle: "Movement & Early SEL",
    hex: "#F6AF32",
    pinColor: "#e0981e",
  },
  {
    key: "miss-maisy",
    heading: "Preschool",
    subtitle: "Community & Care",
    hex: "#6B9A7A",
    pinColor: "#4b7458",
  },
  {
    key: "old-macdonald",
    heading: "Kindergarten",
    subtitle: "Circle Song & Community",
    hex: "#B87A4A",
    pinColor: "#a63429",
  },
  {
    key: "mr-rusty",
    heading: "Kindergarten Music",
    subtitle: "Rhythm & Dance",
    hex: "#3589C4",
    pinColor: "#286899",
  },
  {
    key: "miss-hayley",
    heading: "Grade 1",
    subtitle: "Literacy, Music & Drama",
    hex: "#D95C86",
    pinColor: "#b8436c",
  },
  {
    key: "mr-maisy",
    heading: "Grade 2",
    subtitle: "Health & Collaborative Play",
    hex: "#C45D62",
    pinColor: "#a63429",
  },
  {
    key: "mr-sam",
    heading: "Math & Building",
    subtitle: "Whole School",
    hex: "#2A9A9A",
    pinColor: "#1f7878",
  },
  {
    key: "mr-puddles",
    heading: "Science & Arts",
    subtitle: "Whole School",
    hex: "#5367B5",
    pinColor: "#3e4f94",
  },
] as const;

export function AboutProductPage({ story }: { story?: ReactNode }) {
  const barnScene = WEB_ASSETS["scene-oldmac-school"];

  return (
    <div className="surface-studio-linen flex flex-1 flex-col">
      {/* 1. DEEP WOVEN INDIGO-DENIM HERO BANNER WITH BARN SCHOOLHOUSE DIORAMA */}
      <section
        aria-labelledby="about-hero-heading"
        className="surface-denim-shelf relative border-b-4 border-primary py-10 sm:py-14"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-3 inset-y-2.5 rounded-2xl border border-dashed border-ink-chalk-gold/30"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="flex flex-col gap-4">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-ink-chalk-gold">
              <span className="size-2 rounded-full bg-ink-chalk-gold" aria-hidden />
              Creative Direction &amp; Visual Worlds
            </p>

            <h1
              id="about-hero-heading"
              className="font-heading text-4xl font-bold leading-[1.1] text-ink-on-dark sm:text-5xl"
            >
              Songs teachers know.
              <br />
              Places children can grow.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-on-dark/85">
              A tactile creative studio and songbook project pairing the beloved early-years recordings of Kathy Reid-Naiman with handcrafted needle-felted character dioramas and calm classroom song resources. Visual worlds &amp; web by Jesse Naiman.
            </p>

            <p className="font-hand pt-1 text-xl text-ink-chalk-gold sm:text-2xl">
              Familiar Songs &nbsp;·&nbsp; Circle Time Guides &nbsp;·&nbsp; Printable Classroom Sheets
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="overflow-hidden rounded-2xl border-4 border-paper-note bg-midnight-studio shadow-2xl">
              <Image
                src={barnScene.publicPath}
                alt={barnScene.alt}
                width={barnScene.width}
                height={barnScene.height}
                className="aspect-[16/10] w-full object-cover"
                priority
              />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-paper-note px-4 py-2 text-ink-primary shadow-md">
              <span className="font-hand text-lg font-bold">
                Old MacDonald&apos;s Farm Schoolhouse
              </span>
              <span className="size-3 rounded-full bg-cta-barn shadow-xs" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TAPED MATTE-COTTON EDITORIAL FOLIO WITH REAL NEEDLE, RED WOOL THREAD & WOOD BUTTON */}
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section aria-labelledby="bridge-story-heading" className="mx-auto w-full max-w-4xl">
          <PinnedCottonNote fastener="tape" className="p-7 sm:p-11">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-secondary">
              <span>About the Project</span>
              <span>Music &amp; Visual Storytelling</span>
            </div>

            <h2
              id="bridge-story-heading"
              className="mt-4 font-heading text-2xl font-bold text-ink-primary sm:text-3xl"
            >
              A Bridge from Song to Story
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Old MacDonald Had a School pairs the beloved early-childhood recordings of Kathy Reid-Naiman (Merriweather Records) with handcrafted needle-felted character worlds, stop-motion music videos, and calm, ready-to-use classroom song resources created by Jesse Naiman. Every room, song card, and circle routine is built to leave space for young learners and the adults who sing alongside them.
            </p>

            {/* Real Sewing Needle + Hand-Sewn Crimson Wool Thread + Carved Wooden Button */}
            <div className="my-9 flex flex-col items-center gap-2" aria-hidden>
              <div className="flex w-full items-center gap-3">
                <Image
                  src="/assets/04-materials/v3/needle-and-red-thread.png"
                  alt=""
                  width={44}
                  height={44}
                  className="size-10 shrink-0 object-contain"
                />
                <div className="relative flex flex-1 items-center">
                  <div className="w-full border-t-[2.5px] border-dashed border-thread-red" />
                </div>
                <Image
                  src="/assets/04-materials/v3/sewn-wood-button.png"
                  alt=""
                  width={40}
                  height={40}
                  className="size-9 shrink-0 object-contain drop-shadow-xs"
                />
              </div>
              <span className="font-hand text-base text-thread-red">
                — songs carried from circle time into classroom play —
              </span>
            </div>

            {/* Two Balanced Attribution & Inquiry Columns (D-36 & D-39) */}
            <div id="work-with-jesse" className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-ink-primary">
                    Jesse Naiman
                  </h3>
                  <p className="mt-0.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-secondary">
                    Creative Direction, Visual Worlds &amp; Web
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    Crafting tactile needle-felted character worlds, stop-motion music video direction, storybook illustration systems, and calm web architecture grounded in handmade studio textures.
                  </p>
                </div>

                <div>
                  <a
                    href="#contact"
                    className="inline-flex min-h-10 items-center rounded-full bg-primary px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-on-dark shadow-xs transition-transform hover:-translate-y-0.5"
                  >
                    Studio Inquiries · Coming Soon
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-ink-primary">
                    Kathy Reid-Naiman
                  </h3>
                  <p className="mt-0.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-secondary">
                    Merriweather Records · Early Childhood Music
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    Award-winning Canadian children&apos;s recording artist behind the Merriweather Records catalogue of gentle participatory songs, fingerplays, and circle games sung in classrooms, libraries, and homes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-cta-barn px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-on-dark shadow-xs hover:opacity-95"
                  >
                    Watch on YouTube <ExternalLink className="size-3" aria-hidden />
                  </a>
                  <a
                    href="https://kathyreidnaiman.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-on-dark shadow-xs hover:opacity-95"
                  >
                    Visit kathyreidnaiman.com <ExternalLink className="size-3" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </PinnedCottonNote>
        </section>

        {/* 3. DARK PINE PINBOARD: 8 VISUAL CLASSROOM GUIDES */}
        <section id="farm-school-teachers" aria-label="Visual classroom guides">
          <InsetCorkPanel
            title="Visual Guides Across Every Room"
            subtitle="Every age room and subject area carries its own illustrated companion and felt color"
            badgeText="8 Classroom Rooms"
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
              {FARM_SCHOOL_ROOMS.map((room) => (
                <div
                  key={room.key}
                  className="note-cotton relative flex flex-col items-center rounded-xl p-3.5 pt-5 text-center"
                >
                  <span
                    aria-hidden
                    style={{ backgroundColor: room.pinColor }}
                    className="absolute -top-2 left-1/2 size-3.5 -translate-x-1/2 rounded-full shadow-xs ring-1 ring-black/20"
                  />
                  <span
                    aria-hidden
                    style={{ backgroundColor: room.hex }}
                    className="mb-3 h-1.5 w-full rounded-full"
                  />
                  <CharacterMedallion
                    character={room.key}
                    size={76}
                    className="size-18"
                  />
                  <h3 className="mt-2.5 font-heading text-xs font-bold text-ink-primary sm:text-[13px]">
                    {room.heading}
                  </h3>
                  <p className="mt-1 text-[10px] leading-snug text-ink-secondary">
                    {room.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </InsetCorkPanel>
        </section>

        {/* 4. QUIET LEGAL & CONTACT NOTES (MDX) */}
        {story && (
          <section aria-label="Site notes and policies" className="mx-auto w-full max-w-4xl">
            <div className="note-cotton p-6 sm:p-8 prose prose-sm prose-slate max-w-none text-ink-secondary prose-headings:font-heading prose-headings:text-ink-primary">
              {story}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
