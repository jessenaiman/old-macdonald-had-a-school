"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlayCircle } from "lucide-react";
import { CAST_ASSETS, WEB_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./MobileNavigation";
import { activePageFromPathname, TEACHER_GRADE_ITEMS } from "./site-navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const active = activePageFromPathname(pathname);

  return (
    <header className="relative z-40 w-full border-b border-border bg-paper-note/95 text-ink-primary shadow-[0_2px_10px_rgba(23,32,42,0.05)] backdrop-blur-md print:hidden">
      {/* Primary Navigation Row (Unified Across Every Page — Zero Search / Login / Dark Toggle) */}
      <div className="mx-auto flex min-h-[70px] w-full max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-lg focus-visible:outline-offset-4"
          aria-label="Old MacDonald Had a School home"
        >
          <Image
            src={WEB_ASSETS["brand-emblem-nav-48"].publicPath}
            alt={WEB_ASSETS["brand-emblem-nav-48"].alt}
            width={42}
            height={42}
            className="size-10 shrink-0 rounded-full object-contain drop-shadow-xs"
            priority
          />
          <span className="flex flex-col items-start">
            <strong className="font-heading text-lg font-bold leading-none tracking-tight text-primary sm:text-[22px]">
              Old MacDonald Had a School
            </strong>
            <small className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
              Songs, Circle Lessons &amp; Printables
            </small>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <Link
            href="/songs"
            aria-current={active === "songs" ? "page" : undefined}
            className="inline-flex min-h-11 items-center px-1 text-sm font-bold tracking-wide text-ink-secondary transition-colors hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-cta-barn aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
          >
            Songs
          </Link>

          <Link
            href="/about"
            aria-current={active === "about" ? "page" : undefined}
            className="inline-flex min-h-11 items-center px-1 text-sm font-bold tracking-wide text-ink-secondary transition-colors hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-cta-barn aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
          >
            About
          </Link>

          <div className="group relative">
            <Link
              href={pathname === "/" ? "#songbook-strip" : "/songs"}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-extrabold tracking-wide text-ink-on-dark shadow-sm transition-all hover:bg-denim-indigo-deep hover:-translate-y-0.5"
            >
              <PlayCircle className="size-4 shrink-0" aria-hidden />
              <span>Watch &amp; Listen</span>
            </Link>

            {/* Instant outbound shortcut tray for teachers wanting music playing immediately */}
            <div className="invisible absolute right-0 top-full z-50 w-64 pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="note-cotton flex flex-col gap-1.5 rounded-2xl p-3 shadow-xl">
                <p className="px-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                  Kathy Reid-Naiman Audio
                </p>
                <a
                  href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-cta-barn px-3 py-2 text-xs font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                >
                  <span>Watch on YouTube</span>
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href="https://kathyreidnaiman.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2 text-xs font-extrabold text-ink-on-dark transition-opacity hover:opacity-95"
                >
                  <span>Merriweather Records</span>
                  <span aria-hidden>↗</span>
                </a>
                <Link
                  href="/songs"
                  className="flex items-center justify-between rounded-xl border border-border bg-studio-wall px-3 py-2 text-xs font-bold text-ink-primary transition-colors hover:bg-studio-wall-warm"
                >
                  <span>Open Songbook Shelf</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={pathname === "/" ? "#songbook-strip" : "/songs"}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-extrabold text-ink-on-dark shadow-xs"
          >
            <PlayCircle className="size-3.5 shrink-0" aria-hidden />
            <span>Listen</span>
          </Link>
          <MobileNavigation key={pathname} active={active} />
        </div>
      </div>

      {/* Persistent 5 Stitched Wool-Felt Grade Folder Tabs Row (Direct #0B1117 Ink Over Dyed Felt — Zero White Boxes) */}
      <div className="w-full border-t border-dashed border-border bg-studio-wall-warm/90 py-2.5">
        <nav
          aria-label="Classroom grade rooms"
          className="mx-auto grid w-full max-w-[1360px] grid-cols-2 gap-2.5 px-4 sm:grid-cols-5 sm:gap-3 sm:px-6 lg:px-8"
        >
          {TEACHER_GRADE_ITEMS.map((grade) => {
            const isActive = active === grade.key;
            return (
              <Link
                key={grade.key}
                href={grade.href}
                aria-current={isActive ? "page" : undefined}
                style={{ backgroundColor: grade.hex }}
                className={cn(
                  "felt-stitch-card group relative flex min-h-12 items-center gap-2.5 rounded-xl border px-2.5 py-1.5 text-[#0b1117] transition-all",
                  isActive
                    ? "-translate-y-0.5 border-[#102846] ring-2 ring-[#102846] ring-offset-2 ring-offset-studio-wall-warm shadow-md"
                    : "border-[#0b1117]/20 opacity-95 hover:-translate-y-0.5 hover:opacity-100",
                )}
              >
                <span className="felt-stitch-inner-dark" aria-hidden />
                <Image
                  src={CAST_ASSETS[grade.teacherKey].clothBadge}
                  alt=""
                  width={34}
                  height={34}
                  className="relative z-10 size-8 shrink-0 rounded-full bg-paper-note/95 p-0.5 object-contain shadow-xs ring-1 ring-[#0b1117]/20"
                />
                <span className="relative z-10 min-w-0 flex-1 truncate text-center font-heading text-xs font-extrabold tracking-tight text-[#0b1117] sm:text-[14px]">
                  {grade.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
