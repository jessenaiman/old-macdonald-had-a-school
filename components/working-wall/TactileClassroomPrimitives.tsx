import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CAST_ASSETS, REGISTER_02_HEX, type CastCharacterKey } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { TEACHER_GRADE_ITEMS, type TeacherGradeKey } from "../site-navigation";

/**
 * Fuzzy hand-stitched Register 02 wool-felt book-edge grade tabs
 * (Screen 2 v4 & Screen 3 v4 top classroom rim).
 */
export function BookEdgeGradeTabs({
  activeGrade,
  roomLabel,
}: {
  activeGrade: TeacherGradeKey;
  roomLabel?: string;
}) {
  const activeConfig = TEACHER_GRADE_ITEMS.find((g) => g.key === activeGrade) ?? TEACHER_GRADE_ITEMS[1];

  return (
    <div className="w-full border-b-2 border-[#d5c7b0] bg-[#ebe4d5] pt-3 shadow-sm">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-4 px-4 pt-1 sm:px-6 lg:px-8">
        <nav aria-label="Classroom grade rooms" className="flex flex-wrap items-end gap-2 sm:gap-3">
          {TEACHER_GRADE_ITEMS.map((grade) => {
            const isActive = grade.key === activeGrade;
            return (
              <Link
                key={grade.key}
                href={grade.href}
                aria-current={isActive ? "page" : undefined}
                style={{ backgroundColor: grade.hex }}
                className={cn(
                  "felt-stitch-card group relative flex items-center gap-2 rounded-t-[14px] border-x-2 border-t-2 transition-transform",
                  isActive
                    ? "z-20 -mb-[2px] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_-4px_14px_rgba(23,32,42,0.16)]"
                    : "px-3.5 py-2 sm:px-4 sm:py-2.5 opacity-95 hover:-translate-y-0.5",
                  grade.darkInk
                    ? "border-black/15 text-ink-primary"
                    : "border-black/20 text-paper-note",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-1 rounded-t-[10px] border border-dashed",
                    grade.darkInk ? "border-ink-primary/30" : "border-paper-note/65",
                  )}
                />
                <Image
                  src={CAST_ASSETS[grade.teacherKey].clothBadge}
                  alt=""
                  width={26}
                  height={26}
                  className="relative z-10 size-6 shrink-0 rounded-full bg-paper-note p-0.5 object-contain shadow-xs"
                />
                <span
                  className={cn(
                    "relative z-10 text-xs font-extrabold uppercase tracking-wider sm:text-[13px]",
                    isActive && "font-heading",
                  )}
                >
                  {grade.label}
                </span>
                {isActive && (
                  <span className="relative z-10 ml-1 -rotate-1 rounded-md border border-black/10 bg-paper-note px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-ink-primary shadow-xs">
                    You Are Here
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 pb-2.5 text-xs font-semibold text-ink-secondary xl:flex">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: activeConfig.hex }}
            aria-hidden
          />
          <strong className="font-heading text-sm text-ink-primary">
            {roomLabel ?? `${activeConfig.label} Room`}
          </strong>
          <span aria-hidden>·</span>
          <span>
            {activeConfig.teacherName} &amp; {activeConfig.learnerName}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Recessed warm-oak framed seamless natural cork board (D-10: framed sections only).
 */
export function InsetCorkPanel({
  title,
  subtitle,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("surface-oak-cork p-5 sm:p-7", className)}>
      {title && (
        <div className="mb-6 flex justify-center">
          <div className="note-cotton relative inline-flex flex-col items-center rounded-xl px-6 py-2.5 text-center shadow-md">
            <span
              aria-hidden
              className="absolute -top-2.5 left-4 size-3.5 rounded-full bg-[#3b6fa0] shadow-sm ring-1 ring-black/20"
            />
            <span
              aria-hidden
              className="absolute -top-2.5 right-4 size-3.5 rounded-full bg-[#c93e2f] shadow-sm ring-1 ring-black/20"
            />
            <h2 className="font-heading text-base font-bold tracking-tight text-ink-primary sm:text-lg">
              {title}
            </h2>
            {subtitle && (
              <p className="font-hand text-base text-ink-secondary">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

export type FastenerKind = "pushpin-red" | "pushpin-blue" | "pushpin-green" | "tape" | "paperclip" | "none";

/**
 * Crisp matte-cotton classroom note (#FDFBF7) with real studio fastener accents.
 */
export function PinnedCottonNote({
  fastener = "pushpin-red",
  curl = true,
  className,
  children,
}: {
  fastener?: FastenerKind;
  curl?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("note-cotton p-5 sm:p-6", curl && "note-cotton-curl", className)}>
      {fastener === "pushpin-red" && (
        <Image
          src="/assets/04-materials/v3/push-pin-red.png"
          alt=""
          width={28}
          height={28}
          aria-hidden
          className="pointer-events-none absolute -top-3 left-1/2 z-20 size-7 -translate-x-1/2 object-contain drop-shadow-md"
        />
      )}
      {fastener === "pushpin-blue" && (
        <span
          aria-hidden
          className="pointer-events-none absolute -top-2 left-1/2 z-20 size-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#7eb3e6,#234f7a)] shadow-md ring-1 ring-black/20"
        />
      )}
      {fastener === "pushpin-green" && (
        <span
          aria-hidden
          className="pointer-events-none absolute -top-2 left-1/2 z-20 size-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8fd4a4,#23593f)] shadow-md ring-1 ring-black/20"
        />
      )}
      {fastener === "tape" && (
        <Image
          src="/assets/04-materials/v3/masking-tape-strip.png"
          alt=""
          width={84}
          height={28}
          aria-hidden
          className="pointer-events-none absolute -top-3 right-6 z-20 h-7 w-20 -rotate-2 object-contain opacity-95 drop-shadow-xs"
        />
      )}
      {fastener === "paperclip" && (
        <Image
          src="/assets/04-materials/v3/paperclip-double-loop.png"
          alt=""
          width={28}
          height={44}
          aria-hidden
          className="pointer-events-none absolute -top-4 left-6 z-20 h-10 w-6 object-contain drop-shadow-xs"
        />
      )}
      {children}
    </div>
  );
}

/**
 * Circular embroidered cloth medallion (Role 1 per D-29).
 */
export function CharacterMedallion({
  character,
  size = 96,
  className,
}: {
  character: CastCharacterKey;
  size?: number;
  className?: string;
}) {
  const asset = CAST_ASSETS[character];
  return (
    <Image
      src={asset.clothBadge}
      alt={`${character.replace(/-/g, " ")} embroidered cloth medallion`}
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-contain drop-shadow-md", className)}
    />
  );
}

/**
 * Live 3-shape CSS geometry face-patch (Role 2 per D-29: circle, square, rectangle).
 */
export function CharacterFacePatch({
  character,
  shape = "circle",
  size = 44,
  className,
}: {
  character: CastCharacterKey;
  shape?: "circle" | "square" | "rectangle";
  size?: number;
  className?: string;
}) {
  const asset = CAST_ASSETS[character];
  const hex = REGISTER_02_HEX[character];
  return (
    <span
      data-character={character}
      data-patch-shape={shape}
      style={{ backgroundColor: `color-mix(in oklch, ${hex} 68%, white)` }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden border-2 border-paper-note shadow-sm",
        className,
      )}
    >
      <Image
        src={asset.facePatch}
        alt=""
        width={size}
        height={size}
        className="size-full object-contain p-0.5"
      />
    </span>
  );
}
