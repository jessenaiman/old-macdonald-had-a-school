import type { CastCharacterKey } from "@/lib/assets";

export type ActivePage =
  | "home"
  | "songs"
  | "about"
  | "daycare"
  | "pre-school"
  | "kindergarten"
  | "grade-one"
  | "grade-two";

export interface TeacherGradeItem {
  readonly key: "daycare" | "pre-school" | "kindergarten" | "grade-one" | "grade-two";
  readonly label: string;
  readonly href: string;
  readonly teacherKey: CastCharacterKey;
  readonly teacherName: string;
  readonly learnerKey: CastCharacterKey;
  readonly learnerName: string;
  readonly hex: string;
  readonly darkInk: boolean;
  readonly focusSummary: string;
}

/**
 * Canonical Register 02 Grade Owners (D-28, D-30, D-51):
 * - Daycare: Miss Puddles (#F6AF32) + Penny (#F9CB7A) — no conflicting age range
 * - Preschool: Miss Maisy (#6B9A7A) + Scout (#8DCAA8)
 * - Kindergarten: Old MacDonald (#B87A4A) + Maisy (#E8C8A0) (Mr Rusty co-leading K Music)
 * - Grade 1: Miss Hayley (#D95C86) + Whiskers (#E695B0)
 * - Grade 2: Mr Maisy (#C45D62) + Hopper (#E66C71)
 */
export const TEACHER_GRADE_ITEMS: readonly TeacherGradeItem[] = [
  {
    key: "daycare",
    label: "Daycare",
    href: "/grade/daycare",
    teacherKey: "miss-puddles",
    teacherName: "Miss Puddles",
    learnerKey: "penny",
    learnerName: "Penny",
    hex: "#F6AF32",
    darkInk: true,
    focusSummary: "Gentle lap rhymes, circle bounces & sensory play",
  },
  {
    key: "pre-school",
    label: "Preschool",
    href: "/grade/pre-school",
    teacherKey: "miss-maisy",
    teacherName: "Miss Maisy",
    learnerKey: "scout",
    learnerName: "Scout",
    hex: "#6B9A7A",
    darkInk: false,
    focusSummary: "Story circle, community care & nature rhythms",
  },
  {
    key: "kindergarten",
    label: "Kindergarten",
    href: "/grade/kindergarten",
    teacherKey: "old-macdonald",
    teacherName: "Old MacDonald",
    learnerKey: "maisy",
    learnerName: "Maisy",
    hex: "#B87A4A",
    darkInk: false,
    focusSummary: "Open-circle sing-alongs, steady beat & joyful discovery",
  },
  {
    key: "grade-one",
    label: "Grade 1",
    href: "/grade/grade-one",
    teacherKey: "miss-hayley",
    teacherName: "Miss Hayley",
    learnerKey: "whiskers",
    learnerName: "Whiskers",
    hex: "#D95C86",
    darkInk: false,
    focusSummary: "Literacy, story voice, music & expressive movement",
  },
  {
    key: "grade-two",
    label: "Grade 2",
    href: "/grade/grade-two",
    teacherKey: "mr-maisy",
    teacherName: "Mr Maisy",
    learnerKey: "hopper",
    learnerName: "Hopper",
    hex: "#C45D62",
    darkInk: false,
    focusSummary: "Collaborative inquiry, active rhythm & pattern building",
  },
] as const;

export type TeacherGradeKey = TeacherGradeItem["key"];

export const NAV_ITEMS: readonly { href: string; label: string; key: ActivePage }[] = [
  { href: "/", label: "Home", key: "home" },
  { href: "/songs", label: "Songs", key: "songs" },
  { href: "/about", label: "About", key: "about" },
];

export function activePageFromPathname(pathname: string): ActivePage {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/grade/daycare")) return "daycare";
  if (pathname.startsWith("/grade/pre-school") || pathname.startsWith("/grade/preschool")) return "pre-school";
  if (pathname.startsWith("/grade/kindergarten")) return "kindergarten";
  if (pathname.startsWith("/grade/grade-one")) return "grade-one";
  if (pathname.startsWith("/grade/grade-two")) return "grade-two";
  if (pathname.startsWith("/songs")) return "songs";
  if (pathname.startsWith("/about")) return "about";
  return "home";
}
