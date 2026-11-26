"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CAST_ASSETS, WEB_ASSETS } from "@/lib/assets";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, TEACHER_GRADE_ITEMS, type ActivePage } from "./site-navigation";

export function MobileNavigation({
  active,
  isDarkHeader = false,
}: {
  active?: ActivePage;
  isDarkHeader?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          className={cn(
            "size-11",
            isDarkHeader
              ? "text-ink-on-dark hover:bg-white/10 hover:text-ink-on-dark"
              : "text-ink-primary hover:bg-studio-wall-warm",
          )}
          aria-label="Open navigation menu"
        >
          <Menu aria-hidden="true" />
          <span className="sr-only">Open navigation menu</span>
        </Button>
      </SheetTrigger>

      <SheetContent
        className="surface-studio-linen overflow-y-auto border-l-2 border-cork-frame-wood/30 p-5"
        side="right"
        showCloseButton={false}
      >
        <SheetHeader className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-cork-frame-wood/20 pb-4">
          <Image
            src={WEB_ASSETS["brand-emblem-nav-48"].publicPath}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full object-contain"
          />
          <div className="min-w-0 text-left">
            <SheetTitle className="font-heading text-base text-ink-primary">
              Old MacDonald Had a School
            </SheetTitle>
            <SheetDescription className="text-xs text-ink-secondary">
              Song-first classroom rooms &amp; repertoire
            </SheetDescription>
          </div>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close navigation menu">
              <X aria-hidden="true" />
            </Button>
          </SheetClose>
        </SheetHeader>

        <nav className="mt-4 flex flex-col gap-2" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "note-cotton flex min-h-11 items-center rounded-xl px-4 py-2.5 text-sm font-bold transition-colors",
                active === item.key
                  ? "ring-2 ring-primary text-primary"
                  : "text-ink-primary hover:bg-studio-wall-warm",
              )}
            >
              {item.label}
            </Link>
          ))}

          <p className="px-1 pt-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-secondary">
            Classroom Grade Rooms
          </p>
          <div className="flex flex-col gap-2">
            {TEACHER_GRADE_ITEMS.map((grade) => (
              <Link
                key={grade.key}
                href={grade.href}
                aria-current={active === grade.key ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={{ backgroundColor: grade.hex }}
                className={cn(
                  "felt-stitch-card relative flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2.5 font-bold shadow-sm transition-transform active:scale-[0.99]",
                  grade.darkInk ? "text-ink-primary" : "text-paper-note",
                  active === grade.key && "ring-2 ring-ink-primary ring-offset-2",
                )}
              >
                <span className="felt-stitch-inner" aria-hidden />
                <Image
                  src={CAST_ASSETS[grade.teacherKey].clothBadge}
                  alt=""
                  width={34}
                  height={34}
                  className="relative z-10 size-8 rounded-full bg-paper-note p-0.5 object-contain shadow-sm"
                />
                <span className="relative z-10 flex flex-col leading-tight">
                  <span className="text-sm font-extrabold">{grade.label}</span>
                  <span className="text-xs opacity-90">{grade.teacherName}</span>
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/about#work-with-jesse"
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-midnight-studio px-4 py-2.5 text-xs font-extrabold tracking-wide text-ink-on-dark shadow-md"
          >
            Work With Jesse →
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
