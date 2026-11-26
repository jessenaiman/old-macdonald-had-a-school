"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const pathname = usePathname();
  const isDenimHome = pathname === "/";

  return (
    <footer
      aria-labelledby="footer-heading"
      className={cn(
        "border-t transition-colors",
        isDenimHome
          ? "surface-denim-shelf border-dashed border-ink-chalk-gold/30 text-ink-on-dark/90"
          : "bg-studio-wall-warm border-[#d8cbb6] text-ink-primary",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <h2 id="footer-heading" className="sr-only">
          Site attribution and outbound links
        </h2>

        <div className="flex flex-col gap-1 text-xs sm:text-[13px]">
          <p className="leading-relaxed">
            <strong className="font-bold">Music:</strong>{" "}
            <a
              href="https://kathyreidnaiman.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/40 underline-offset-4 hover:decoration-current"
            >
              Kathy Reid-Naiman / Merriweather Records
            </a>{" "}
            <span aria-hidden className="mx-1.5 opacity-60">
              ·
            </span>{" "}
            <strong className="font-bold">Creative Direction, Video, Art &amp; Web:</strong>{" "}
            <Link
              href="/about#work-with-jesse"
              className="underline decoration-current/40 underline-offset-4 hover:decoration-current"
            >
              Jesse Naiman
            </Link>
          </p>
          <p className={cn("text-xs", isDenimHome ? "text-ink-on-dark/70" : "text-ink-secondary")}>
            Handcrafted studio fabrics, song-first circle routines, and zero-parchment classroom boards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold">
          <Link href="/grade/pre-school" className="hover:underline underline-offset-4">
            Grade Rooms
          </Link>
          <Link href="/songs" className="hover:underline underline-offset-4">
            Songbook Shelf
          </Link>
          <a
            href="https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            YouTube ↗
          </a>
          <a
            href="https://kathyreidnaiman.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            Merriweather Records ↗
          </a>
          <span className={cn("font-normal", isDenimHome ? "text-ink-on-dark/70" : "text-ink-secondary")}>
            &copy; {new Date().getFullYear()} Old MacDonald Had a School
          </span>
        </div>
      </div>
    </footer>
  );
}
