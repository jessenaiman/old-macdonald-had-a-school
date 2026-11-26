import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getLesson } from "../../lib/content";
import {
  getCurriculumLessonByTitleAndGrade,
  getCurriculumLessonStandIn,
  getCurriculumTopic,
} from "@/lib/data";
import { gradeKeysForLabel, type GradeKey } from "../../lib/grade-routes";
import { LessonDocument } from "../LessonDocument";
import {
  BookEdgeGradeTabs,
  CharacterMedallion,
} from "../working-wall/TactileClassroomPrimitives";
import { DatabaseLessonDocument } from "./DatabaseLessonDocument";
import { GRADE_WORKSPACE_CONFIGS } from "./grade-config";

export async function GradeLessonPage({
  slug,
  grade,
}: {
  slug: string;
  grade: GradeKey;
}) {
  const lesson = await getLesson(slug);
  if (lesson && !gradeKeysForLabel(lesson.metadata.grade).includes(grade)) {
    notFound();
  }

  const databaseTopic = getCurriculumTopic(slug, grade);
  if (!lesson && !databaseTopic) {
    notFound();
  }

  const config = GRADE_WORKSPACE_CONFIGS[grade];
  const curriculumGradeLabel = grade === "pre-school" ? "Preschool" : config.gradeLabel;
  const curriculumLesson =
    getCurriculumLessonByTitleAndGrade(
      databaseTopic?.title ?? lesson?.metadata.title ?? "",
      curriculumGradeLabel,
    ) ?? (lesson ? getCurriculumLessonStandIn(lesson.metadata.title, curriculumGradeLabel) : null);

  const subject = databaseTopic?.subject ?? lesson?.metadata.subject ?? "Classroom Circle";
  const title = lesson?.metadata.title ?? databaseTopic?.title ?? "Lesson Guide";

  return (
    <div className="surface-studio-linen flex flex-1 flex-col" data-grade={grade}>
      <div className="print:hidden">
        <BookEdgeGradeTabs
          activeGrade={grade}
          roomLabel={`${config.roomCode} · ${config.teacherName} · ${config.academicLead}`}
        />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-4 pt-5 sm:px-6 lg:px-8 print:hidden">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-secondary">
          <Link href={`/grade/${grade}`} className="hover:text-primary hover:underline">
            {config.gradeLabel}
          </Link>
          <span aria-hidden>›</span>
          <span>{subject}</span>
          <span aria-hidden>›</span>
          <span className="text-primary">{title}</span>
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:px-8 print:block print:p-0">
        {/* LEFT CHALKBOARD PINE RAIL (Screen 3 v4) */}
        <aside
          aria-label={`${config.gradeLabel} classroom rail`}
          className="chalkboard-rail relative flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-5 lg:sticky lg:top-24 lg:w-[250px] print:hidden"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-white/25"
          />
          <div className="relative z-10 flex flex-col">
            <div className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
              <CharacterMedallion
                character={config.teacherKey}
                size={52}
                className="size-13 rounded-full bg-paper-note p-0.5"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-chalk-gold">
                  {config.gradeLabel}
                </p>
                <p className="truncate font-heading text-base font-bold text-ink-on-dark">
                  {config.teacherName}
                </p>
                <p className="truncate text-[11px] text-ink-on-dark/75">{config.academicLead}</p>
              </div>
            </div>

            <nav className="mt-4 flex flex-col gap-1" aria-label="Lesson sections">
              <a
                href="#lesson-plan"
                className="flex items-center justify-between rounded-xl bg-white/15 px-3 py-2.5 text-xs font-bold text-ink-on-dark"
              >
                <span>01 Classroom Flow</span>
                <span className="rounded bg-cast-miss-maisy px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
                  Active
                </span>
              </a>
              <Link
                href={`/grade/${grade}#learning-paths`}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold text-ink-on-dark/80 hover:bg-white/10 hover:text-ink-on-dark"
              >
                <span>02 Learning Paths</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/songs"
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold text-ink-on-dark/80 hover:bg-white/10 hover:text-ink-on-dark"
              >
                <span>03 Classroom Songs</span>
                <span aria-hidden>→</span>
              </Link>
            </nav>

            <Link
              href={`/grade/${grade}`}
              className="mt-4 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-ink-chalk-gold hover:underline"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Return to {config.gradeLabel} Room
            </Link>
          </div>

          <div className="relative z-10 mt-8 -rotate-1 rounded-lg bg-sticky-yellow p-3.5 text-ink-primary shadow-md">
            <span
              aria-hidden
              className="absolute -top-2 left-1/2 size-3.5 -translate-x-1/2 rounded-full bg-[#c93e2f] shadow-xs ring-1 ring-black/20"
            />
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-primary/75">
              Teacher Reminder
            </p>
            <p className="font-hand mt-1 text-lg font-bold leading-snug text-ink-primary">
              &ldquo;{config.reminderQuote}&rdquo;
            </p>
          </div>
        </aside>

        {/* MAIN LESSON CONTENT */}
        <div className="min-w-0 flex-1">
          {lesson ? (
            <LessonDocument
              Content={lesson.Content}
              metadata={lesson.metadata}
              grade={grade}
              curriculumLesson={curriculumLesson}
            />
          ) : (
            <DatabaseLessonDocument topic={databaseTopic} curriculumLesson={curriculumLesson} />
          )}
        </div>
      </div>
    </div>
  );
}
