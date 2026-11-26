"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { CAST_ASSETS, WEB_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./MobileNavigation";
import { activePageFromPathname, TEACHER_GRADE_ITEMS } from "./site-navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const active = activePageFromPathname(pathname);
  const isDenimHome = pathname === "/";
  const isGradeActive = TEACHER_GRADE_ITEMS.some((g) => g.key === active);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors",
        isDenimHome
          ? "surface-denim-shelf border-b border-dashed border-ink-chalk-gold/35 text-ink-on-dark"
          : "bg-paper-note/95 text-ink-primary border-b border-[#dfd4c1] shadow-[0_1px_8px_rgba(23,32,42,0.04)] backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
            className="size-10 shrink-0 rounded-full object-contain drop-shadow-sm"
            priority
          />
          <span className="flex flex-col items-start">
            <strong
              className={cn(
                "font-heading text-lg font-bold tracking-tight sm:text-[22px] leading-none",
                isDenimHome ? "text-ink-on-dark" : "text-primary",
              )}
            >
              Old MacDonald Had a School
            </strong>
            {!isDenimHome && (
              <small className="mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-secondary">
                Teacher Lesson Resources
              </small>
            )}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          <Link
            href="/"
            aria-current={active === "home" ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center px-1 text-sm font-bold tracking-wide transition-colors",
              isDenimHome
                ? "text-ink-on-dark/90 hover:text-ink-on-dark aria-[current=page]:underline aria-[current=page]:decoration-ink-chalk-gold aria-[current=page]:underline-offset-8"
                : "text-ink-secondary hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-secondary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8",
            )}
          >
            Home
          </Link>

          <div className="group relative">
            <Link
              href="/grade/pre-school"
              aria-current={isGradeActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center gap-1 px-1 text-sm font-bold tracking-wide transition-colors",
                isDenimHome
                  ? "text-ink-on-dark/90 hover:text-ink-on-dark"
                  : isGradeActive
                    ? "text-primary underline decoration-secondary decoration-2 underline-offset-8"
                    : "text-ink-secondary hover:text-primary",
              )}
            >
              Grades
              <ChevronDown className="size-4 opacity-75 transition-transform group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute right-0 top-full z-50 w-72 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="note-cotton rounded-2xl p-2.5 shadow-xl">
                <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-secondary">
                  Choose a Classroom Room
                </p>
                <ul className="flex flex-col gap-1">
                  {TEACHER_GRADE_ITEMS.map((grade) => (
                    <li key={grade.key}>
                      <Link
                        href={grade.href}
                        className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-studio-wall-warm"
                      >
                        <span
                          className="size-3 shrink-0 rounded-full ring-1 ring-black/15"
                          style={{ backgroundColor: grade.hex }}
                          aria-hidden
                        />
                        <Image
                          src={CAST_ASSETS[grade.teacherKey].clothBadge}
                          alt=""
                          width={32}
                          height={32}
                          className="size-8 shrink-0 rounded-full object-contain"
                        />
                        <span className="flex min-w-0 flex-col">
                          <span className="text-sm font-bold text-ink-primary">{grade.label}</span>
                          <span className="truncate text-xs text-ink-secondary">{grade.teacherName}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Link
            href="/songs"
            aria-current={active === "songs" ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center px-1 text-sm font-bold tracking-wide transition-colors",
              isDenimHome
                ? "text-ink-on-dark/90 hover:text-ink-on-dark"
                : "text-ink-secondary hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-secondary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8",
            )}
          >
            Songs
          </Link>

          <Link
            href="/about"
            aria-current={active === "about" ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center px-1 text-sm font-bold tracking-wide transition-colors",
              isDenimHome
                ? "text-ink-on-dark/90 hover:text-ink-on-dark"
                : "text-ink-secondary hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-secondary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8",
            )}
          >
            About
          </Link>

          <Link
            href="/about#work-with-jesse"
            className={cn(
              "inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition-transform hover:-translate-y-0.5",
              isDenimHome
                ? "border border-ink-on-dark/55 bg-denim-indigo-deep/60 text-ink-on-dark hover:bg-ink-on-dark hover:text-denim-indigo-deep"
                : "bg-midnight-studio text-ink-on-dark shadow-sm hover:bg-primary",
            )}
          >
            Work With Jesse <span aria-hidden className="ml-1.5">→</span>
          </Link>
        </nav>

        <div className="flex items-center md:hidden">
          <MobileNavigation key={pathname} active={active} isDarkHeader={isDenimHome} />
        </div>
      </div>
    </header>
  );
}
