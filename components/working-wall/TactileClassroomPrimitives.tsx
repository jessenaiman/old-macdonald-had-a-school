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
                  "felt-stitch-card group relative flex items-center gap-2 rounded-t-[14px] border-x-2 border-t-2 text-[#0b1117] transition-transform",
                  isActive
                    ? "z-20 -mb-[2px] border-[#102846] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_-4px_14px_rgba(23,32,42,0.16)]"
                    : "border-[#0b1117]/20 px-3.5 py-2 sm:px-4 sm:py-2.5 opacity-95 hover:-translate-y-0.5",
                )}
              >
                <span aria-hidden className="felt-stitch-inner-dark rounded-t-[10px]" />
                <Image
                  src={CAST_ASSETS[grade.teacherKey].clothBadge}
                  alt=""
                  width={26}
                  height={26}
                  className="relative z-10 size-6 shrink-0 rounded-full bg-paper-note/95 p-0.5 object-contain shadow-xs ring-1 ring-[#0b1117]/20"
                />
                <span
                  className={cn(
                    "relative z-10 text-xs font-extrabold uppercase tracking-wider text-[#0b1117] sm:text-[13px]",
                    isActive && "font-heading underline decoration-[#102846] decoration-2 underline-offset-4",
                  )}
                >
                  {grade.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 pb-2.5 text-xs font-semibold text-ink-secondary xl:flex">
          <CharacterFacePatch character={activeConfig.teacherKey} shape="circle" size={24} className="size-6" />
          <CharacterFacePatch character={activeConfig.learnerKey} shape="circle" size={24} className="size-6" />
          <strong className="font-heading text-sm text-ink-primary">
            {roomLabel ?? `${activeConfig.label} Room`}
          </strong>
          <span aria-hidden>·</span>
          <span>{activeConfig.focusSummary}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Framed Dark Pine Chalkboard Felt pinboard section (#1E3A2F — zero yellowish cork).
 */
export function InsetPinboardPanel({
  title,
  subtitle,
  badgeText,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("surface-pine-board p-5 sm:p-8", className)}>
      {(title || subtitle || badgeText) && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            {title && (
              <h2 className="font-heading text-2xl font-bold tracking-tight text-ink-on-dark sm:text-[26px]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm font-medium text-[#caeada]">{subtitle}</p>
            )}
          </div>
          {badgeText && (
            <span className="rounded-full bg-paper-note/15 px-3.5 py-1 text-xs font-bold text-ink-on-dark ring-1 ring-paper-note/25">
              {badgeText}
            </span>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

/** Backward-compatible export pointing directly to the Dark Pine Chalkboard Felt pinboard. */
export const InsetCorkPanel = InsetPinboardPanel;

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
          width={32}
          height={32}
          loading="eager"
          aria-hidden
          className="pointer-events-none absolute -top-3.5 left-1/2 z-20 size-8 -translate-x-1/2 object-contain drop-shadow-md"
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
          loading="eager"
          style={{ width: "80px", height: "auto" }}
          aria-hidden
          className="pointer-events-none absolute -top-3 right-6 z-20 -rotate-2 object-contain opacity-95 drop-shadow-xs"
        />
      )}
      {fastener === "paperclip" && (
        <Image
          src="/assets/04-materials/v3/paperclip-double-loop.png"
          alt=""
          width={28}
          height={44}
          loading="eager"
          aria-hidden
          className="pointer-events-none absolute -top-5 left-6 z-20 h-11 w-7 object-contain drop-shadow-xs"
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
      alt=""
      width={size}
      height={size}
      loading="eager"
      aria-hidden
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
        loading="eager"
        className="size-full object-contain p-0.5"
      />
    </span>
  );
}
