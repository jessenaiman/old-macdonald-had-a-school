import Link from "next/link";
import { CharacterMedallion, PinnedCottonNote } from "@/components/working-wall/TactileClassroomPrimitives";

export default function NotFound() {
  return (
    <div className="surface-studio-linen flex flex-1 items-center justify-center px-4 py-16">
      <PinnedCottonNote fastener="pushpin-red" className="flex max-w-lg flex-col items-center gap-4 p-8 text-center">
        <CharacterMedallion character="old-macdonald" size={96} className="size-24" />
        <p className="text-xs font-extrabold uppercase tracking-wider text-ink-secondary">
          Classroom Note Not Found
        </p>
        <h1 className="font-heading text-3xl font-bold text-ink-primary">
          Let&apos;s head back to the open circle.
        </h1>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Choose a grade room or open the Songbook Shelf to find ready-to-lead Kathy Reid-Naiman songs and circle routines.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 py-2.5 text-xs font-extrabold text-ink-on-dark"
          >
            Back to Home
          </Link>
          <Link
            href="/songs"
            className="inline-flex min-h-11 items-center rounded-xl bg-secondary px-5 py-2.5 text-xs font-extrabold text-ink-on-dark"
          >
            Open Songbook Shelf →
          </Link>
        </div>
      </PinnedCottonNote>
    </div>
  );
}
