"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WEB_ASSETS } from "@/lib/assets";
import { TEACHER_GRADE_ITEMS } from "./site-navigation";

export function SiteFooter() {
  usePathname();

  return (
    <footer
      aria-labelledby="footer-heading"
      className="surface-denim-shelf border-t-2 border-dashed border-ink-chalk-gold/35 text-ink-on-dark print:hidden"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <h2 id="footer-heading" className="sr-only">
          Site attribution and navigation
        </h2>

        <div className="flex items-start gap-3.5">
          <Image
            src={WEB_ASSETS["brand-emblem-nav-48"].publicPath}
            alt=""
            width={40}
            height={40}
            loading="eager"
            aria-hidden
            className="mt-0.5 size-10 shrink-0 rounded-full bg-paper-note/95 p-0.5 object-contain shadow-xs"
          />
          <div className="flex flex-col gap-1.5 text-xs sm:text-[13px]">
            <p className="font-heading text-sm font-bold text-ink-on-dark">
              Old MacDonald Had a School
            </p>
            <p className="leading-relaxed text-[#e5eefc]">
              <strong className="font-bold text-ink-chalk-gold">Music:</strong>{" "}
              <a
                href="https://kathyreidnaiman.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#e5eefc]/45 underline-offset-4 transition-colors hover:text-ink-chalk-gold hover:decoration-current"
              >
                Kathy Reid-Naiman / Merriweather Records
              </a>{" "}
              <span aria-hidden className="mx-1.5 opacity-60">
                ·
              </span>{" "}
              <strong className="font-bold text-ink-chalk-gold">Visual Worlds &amp; Web:</strong>{" "}
              <Link
                href="/about"
                className="underline decoration-[#e5eefc]/45 underline-offset-4 transition-colors hover:text-ink-chalk-gold hover:decoration-current"
              >
                Jesse Naiman
              </Link>
            </p>
            <p className="text-xs text-[#c7d6ed]">
              &copy; 2026 Old MacDonald Had a School
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-col items-start gap-2.5 text-xs font-bold lg:items-end"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#dbe6f7]">
            {TEACHER_GRADE_ITEMS.map((grade) => (
              <Link
                key={grade.key}
                href={grade.href}
                className="transition-colors hover:text-ink-chalk-gold hover:underline underline-offset-4"
              >
                {grade.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-ink-on-dark">
            <Link href="/songs" className="transition-colors hover:text-ink-chalk-gold hover:underline underline-offset-4">
              Songs
            </Link>
            <Link href="/about" className="transition-colors hover:text-ink-chalk-gold hover:underline underline-offset-4">
              About
            </Link>
            <a
              href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-chalk-gold transition-colors hover:underline underline-offset-4"
            >
              YouTube ↗
            </a>
            <a
              href="https://kathyreidnaiman.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-chalk-gold hover:underline underline-offset-4"
            >
              Merriweather Records ↗
            </a>
          </div>
        </nav>
      </div>
    </footer>
  );
}
