import "server-only";

import curatedData from "../data/curated-kathy-videos.json";
import type { CastCharacterKey } from "./assets";
import type { GradeKey } from "./grade-routes";

export interface CuratedKathySong {
  readonly youtubeId: string;
  readonly youtubeUrl: string;
  readonly title: string;
  readonly artist: "Kathy Reid-Naiman";
  readonly label: "Merriweather Records";
  readonly gradeKey: GradeKey;
  readonly gradeLabel: string;
  readonly leadTeacher: string;
  readonly teacherKey: CastCharacterKey;
  readonly learnerKey: CastCharacterKey;
  readonly hex: string;
  readonly darkInk: boolean;
  readonly lessonHref: string | null;
  readonly album: string;
  readonly durationLabel: string;
  readonly cueSummary: string;
}

const GRADE_MAP: Record<
  string,
  {
    gradeKey: GradeKey;
    gradeLabel: string;
    teacherKey: CastCharacterKey;
    learnerKey: CastCharacterKey;
    hex: string;
    darkInk: boolean;
  }
> = {
  daycare: {
    gradeKey: "daycare",
    gradeLabel: "Daycare",
    teacherKey: "miss-puddles",
    learnerKey: "penny",
    hex: "#F6AF32",
    darkInk: true,
  },
  preschool: {
    gradeKey: "pre-school",
    gradeLabel: "Preschool",
    teacherKey: "miss-maisy",
    learnerKey: "scout",
    hex: "#6B9A7A",
    darkInk: false,
  },
  kindergarten: {
    gradeKey: "kindergarten",
    gradeLabel: "Kindergarten",
    teacherKey: "old-macdonald",
    learnerKey: "maisy",
    hex: "#B87A4A",
    darkInk: false,
  },
  "grade-one": {
    gradeKey: "grade-one",
    gradeLabel: "Grade 1",
    teacherKey: "miss-hayley",
    learnerKey: "puddles",
    hex: "#D95C86",
    darkInk: false,
  },
  "grade-two": {
    gradeKey: "grade-two",
    gradeLabel: "Grade 2",
    teacherKey: "mr-maisy",
    learnerKey: "hopper",
    hex: "#C45D62",
    darkInk: false,
  },
};

const SONG_ENRICHMENT: Record<
  string,
  { album: string; durationLabel: string; cueSummary: string; lessonHref?: string }
> = {
  "Over in the Meadow": {
    album: "Zoom, Zoom Cuddle and Croon",
    durationLabel: "15 min",
    cueSummary: "Listen for each meadow mother and young learner, hold up the matching number card, and move gently on the beat.",
    lessonHref: "/grade/pre-school/over-in-the-meadow",
  },
  "I Went Down into the Barnyard": {
    album: "Reaching for the Stars",
    durationLabel: "15 min",
    cueSummary: "Match barnyard animal voices, keep a gentle lap-pat pulse, and invite turn-taking choices around the open circle.",
    lessonHref: "/grade/daycare/i-went-down-into-the-barnyard",
  },
  "Old MacDonald Had a Band": {
    album: "Merriweather Records",
    durationLabel: "18 min",
    cueSummary: "Explore rhythm sticks, shakers, and steady beat patterns together as each instrument enters the barnyard band.",
    lessonHref: "/grade/kindergarten/barnyard-count-along",
  },
  "Dig a Little Hole": {
    album: "Reaching for the Stars",
    durationLabel: "15 min",
    cueSummary: "Planting motions, gentle hand scooping, and sensory garden movement for morning circle.",
    lessonHref: "/grade/pre-school/dig-a-little-hole",
  },
  "The Truck Song": {
    album: "Zoom, Zoom Cuddle and Croon",
    durationLabel: "12 min",
    cueSummary: "Big steering-wheel turns, joyful horn cues, and steady coordination with Miss Puddles.",
    lessonHref: "/grade/daycare/september-caregiver-road-routine",
  },
  "Hand Washing Song": {
    album: "Tickles and Tunes",
    durationLabel: "10 min",
    cueSummary: "Gentle soap-scrubbing gestures, finger rhythm, and calm transition cues before snack time.",
  },
  "I Have Ten Little Fingers": {
    album: "Tickles and Tunes",
    durationLabel: "10 min",
    cueSummary: "Fingerplay counting, open-and-shut hand motions, and warm eye-level connection.",
    lessonHref: "/grade/daycare/palmar-grasp-exploration",
  },
  "Here's a Bunny": {
    album: "Spring Is Coming",
    durationLabel: "12 min",
    cueSummary: "Quiet curled-up listening followed by joyful hopping on the musical cue.",
  },
  "Ten Little Candles": {
    album: "Sing the Cold Winter Away",
    durationLabel: "15 min",
    cueSummary: "One-to-one finger counting from 1 to 10 with calm breath and steady beat.",
    lessonHref: "/grade/kindergarten/barnyard-count-along",
  },
  "Minnows In The Georgian Bay": {
    album: "Merriweather Records",
    durationLabel: "15 min",
    cueSummary: "Flowing group movement, partner echoing, and Canadian water-habitat storytelling.",
  },
};

export const KATHY_CHANNEL = curatedData.channel;

export function getCuratedKathyRepertoire(gradeFilter?: GradeKey): CuratedKathySong[] {
  const all = curatedData.videos.map((v) => {
    const g = GRADE_MAP[v.gradeSlug] ?? GRADE_MAP.preschool;
    const extra = SONG_ENRICHMENT[v.title];
    const defaultLessonHref = v.lessonSlug ? `/grade/${g.gradeKey}/${v.lessonSlug}` : null;
    return {
      youtubeId: v.youtubeId,
      youtubeUrl: v.youtubeUrl,
      title: v.title,
      artist: "Kathy Reid-Naiman" as const,
      label: "Merriweather Records" as const,
      gradeKey: g.gradeKey,
      gradeLabel: g.gradeLabel,
      leadTeacher: v.leadTeacher,
      teacherKey: g.teacherKey,
      learnerKey: g.learnerKey,
      hex: g.hex,
      darkInk: g.darkInk,
      lessonHref: extra?.lessonHref ?? defaultLessonHref,
      album: extra?.album ?? "Merriweather Records",
      durationLabel: extra?.durationLabel ?? "12 min",
      cueSummary:
        extra?.cueSummary ??
        "Curated early-years classroom song by Kathy Reid-Naiman for circle movement, rhythm, and shared singing.",
    };
  });

  if (!gradeFilter) return all;
  return all.filter((s) => s.gradeKey === gradeFilter);
}

export interface StandingShelfFolder {
  readonly id: string;
  readonly folderNumber: string;
  readonly title: string;
  readonly gradeKey: GradeKey;
  readonly gradeLabel: string;
  readonly teacherKey: CastCharacterKey;
  readonly learnerKey: CastCharacterKey;
  readonly learnerName: string;
  readonly hex: string;
  readonly album: string;
  readonly durationLabel: string;
  readonly youtubeUrl: string;
  readonly merriweatherUrl: string;
  readonly lessonHref: string;
  readonly cueSummary: string;
}

export const SONGBOOK_SHELF_FOLDERS: readonly StandingShelfFolder[] = [
  {
    id: "barnyard",
    folderNumber: "Folder #01",
    title: "I Went Down into the Barnyard",
    gradeKey: "daycare",
    gradeLabel: "Daycare",
    teacherKey: "miss-puddles",
    learnerKey: "penny",
    learnerName: "Penny",
    hex: "#F6AF32",
    album: "Reaching for the Stars",
    durationLabel: "15 min",
    youtubeUrl: "https://www.youtube.com/watch?v=HIPiJHj6wKw",
    merriweatherUrl: "https://kathyreidnaiman.com",
    lessonHref: "/grade/daycare/i-went-down-into-the-barnyard",
    cueSummary:
      "Match barnyard animal calls, keep a gentle lap-pat pulse, and pause before each verse so young learners can anticipate the sound.",
  },
  {
    id: "meadow",
    folderNumber: "Folder #02",
    title: "Over in the Meadow",
    gradeKey: "pre-school",
    gradeLabel: "Preschool Focus",
    teacherKey: "miss-maisy",
    learnerKey: "scout",
    learnerName: "Scout",
    hex: "#6B9A7A",
    album: "Zoom, Zoom Cuddle and Croon",
    durationLabel: "18 min",
    youtubeUrl: "https://www.youtube.com/watch?v=zuVsgsEaZ94",
    merriweatherUrl: "https://kathyreidnaiman.com",
    lessonHref: "/grade/pre-school/over-in-the-meadow",
    cueSummary:
      "Listen for each meadow mother and child. Name the number together, copy the movement (buzz like bees, hop like frogs), and hold the pause right before the verse turns.",
  },
  {
    id: "band",
    folderNumber: "Folder #03",
    title: "Old MacDonald Had a Band",
    gradeKey: "kindergarten",
    gradeLabel: "Kindergarten",
    teacherKey: "old-macdonald",
    learnerKey: "maisy",
    learnerName: "Maisy",
    hex: "#B87A4A",
    album: "Merriweather Records",
    durationLabel: "18 min",
    youtubeUrl: "https://www.youtube.com/watch?v=cadY2_t5gAU",
    merriweatherUrl: "https://kathyreidnaiman.com",
    lessonHref: "/grade/kindergarten/barnyard-count-along",
    cueSummary:
      "Gather in an open circle with rhythm sticks or hand claps, inviting each section of the classroom band to join on the chorus.",
  },
  {
    id: "clap",
    folderNumber: "Folder #04",
    title: "Clap Your Hands",
    gradeKey: "grade-one",
    gradeLabel: "Grade 1",
    teacherKey: "miss-hayley",
    learnerKey: "puddles",
    learnerName: "Puddles",
    hex: "#D95C86",
    album: "Tickles and Tunes",
    durationLabel: "10 min",
    youtubeUrl: "https://www.youtube.com/channel/UC_THbKUe6o-K64vh7gWCPyQ",
    merriweatherUrl: "https://kathyreidnaiman.com",
    lessonHref: "/grade/pre-school/clap-your-hands-2",
    cueSummary:
      "Simple 2-part rhythm imitation, echo clapping, and joyful gross-motor freeze cues around the classroom rug.",
  },
] as const;
