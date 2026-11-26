import type { CastCharacterKey } from "@/lib/assets";
import type { GradeKey } from "@/lib/grade-routes";

export interface GradeWorkspaceConfig {
  readonly gradeKey: GradeKey;
  readonly gradeLabel: string;
  readonly ageBadge?: string;
  readonly roomCode: string;
  readonly academicLead: string;
  readonly teacherKey: CastCharacterKey;
  readonly teacherName: string;
  readonly learnerKey: CastCharacterKey;
  readonly learnerName: string;
  readonly peekCompanions: readonly CastCharacterKey[];
  readonly hex: string;
  readonly darkInk: boolean;
  readonly headline: string;
  readonly subcopy: string;
  readonly reminderQuote: string;
  readonly teacherNoteQuote: string;
  readonly featuredSong: {
    readonly title: string;
    readonly album: string;
    readonly focus: string;
    readonly youtubeUrl: string;
    readonly merriweatherUrl: string;
    readonly lessonHref: string;
  };
  readonly setupChecklist: readonly string[];
}

export const GRADE_WORKSPACE_CONFIGS: Record<GradeKey, GradeWorkspaceConfig> = {
  daycare: {
    gradeKey: "daycare",
    gradeLabel: "Daycare",
    roomCode: "Room 1-A",
    academicLead: "Movement · Lap Rhymes & Care",
    teacherKey: "miss-puddles",
    teacherName: "Miss Puddles",
    learnerKey: "penny",
    learnerName: "Penny",
    peekCompanions: ["penny", "puddles", "sam"],
    hex: "#F6AF32",
    darkInk: true,
    headline: "Gentle lap rhymes, warm echoes, and room to explore.",
    subcopy:
      "Start with one predictable song cue, hold space for quiet watching or joyful bouncing, and follow the child's lead.",
    reminderQuote: "Every quiet look toward the music already counts as joining in.",
    teacherNoteQuote:
      "Repeat a favourite bounce three times before changing songs — familiarity builds calm confidence.",
    featuredSong: {
      title: "I Went Down into the Barnyard",
      album: "Kathy Reid-Naiman · Reaching for the Stars",
      focus: "Animal Voices & Gentle Pulse",
      youtubeUrl: "https://www.youtube.com/watch?v=HIPiJHj6wKw",
      merriweatherUrl: "https://kathyreidnaiman.com",
      lessonHref: "/grade/daycare/i-went-down-into-the-barnyard",
    },
    setupChecklist: [
      "Clear a soft floor mat with sealed shakers within easy reach",
      "Preview Kathy Reid-Naiman's recording and choose one animal sound cue",
      "Leave an open front edge on the rug so learners can come and go freely",
    ],
  },
  "pre-school": {
    gradeKey: "pre-school",
    gradeLabel: "Preschool",
    ageBadge: "Ages 3–4",
    roomCode: "Room 3-A",
    academicLead: "Community & Care",
    teacherKey: "miss-maisy",
    teacherName: "Miss Maisy",
    learnerKey: "scout",
    learnerName: "Scout",
    peekCompanions: ["scout", "puddles", "hopper"],
    hex: "#6B9A7A",
    darkInk: false,
    headline: "Grow confidence through story, song, and sensation.",
    subcopy:
      "Choose a goal, gather what helps, and shape the lesson around the learners who will meet it. Built for warm, calm early-learning morning routines.",
    reminderQuote: "Invite a choice · Notice the story.",
    teacherNoteQuote:
      "Ask open questions, wait for their ideas, and celebrate every choice.",
    featuredSong: {
      title: "Over in the Meadow",
      album: "Kathy Reid-Naiman · Zoom, Zoom Cuddle and Croon",
      focus: "Counting & Rhyme · Preschool Core",
      youtubeUrl: "https://www.youtube.com/watch?v=zuVsgsEaZ94",
      merriweatherUrl: "https://kathyreidnaiman.com",
      lessonHref: "/grade/pre-school/over-in-the-meadow",
    },
    setupChecklist: [
      "Set out the blue circle mat and meadow number cards 1–5",
      "Review Kathy Reid-Naiman's acoustic track tempo before circle",
      "Prepare 3 open question prompts for turn-taking and animal actions",
    ],
  },
  kindergarten: {
    gradeKey: "kindergarten",
    gradeLabel: "Kindergarten",
    ageBadge: "Ages 4–6",
    roomCode: "Barn Hall",
    academicLead: "Headmaster & Song · Co-Lead: Mr Rusty",
    teacherKey: "old-macdonald",
    teacherName: "Old MacDonald",
    learnerKey: "maisy",
    learnerName: "Maisy",
    peekCompanions: ["maisy", "rusty", "sam"],
    hex: "#B87A4A",
    darkInk: false,
    headline: "Turn shared rhythm into a whole day of discovery.",
    subcopy:
      "Gather around the open circle rug with steady-beat songs, counting games, and playful community routines led side by side.",
    reminderQuote: "Keep the circle open — every voice changes the band.",
    teacherNoteQuote:
      "Start with a steady knee-pat before adding instruments so every learner feels the heartbeat together.",
    featuredSong: {
      title: "Old MacDonald Had a Band",
      album: "Kathy Reid-Naiman · Merriweather Records",
      focus: "Steady Beat, Counting & Community",
      youtubeUrl: "https://www.youtube.com/watch?v=cadY2_t5gAU",
      merriweatherUrl: "https://kathyreidnaiman.com",
      lessonHref: "/grade/kindergarten/barnyard-count-along",
    },
    setupChecklist: [
      "Place rhythm sticks and hand drums in a centre basket",
      "Post number cards 1–10 on the low easel at child eye level",
      "Cue Kathy Reid-Naiman's track for the opening circle welcome",
    ],
  },
  "grade-one": {
    gradeKey: "grade-one",
    gradeLabel: "Grade 1",
    ageBadge: "Ages 6–7",
    roomCode: "Story Loft",
    academicLead: "Literacy · Music & Drama",
    teacherKey: "miss-hayley",
    teacherName: "Miss Hayley",
    learnerKey: "puddles",
    learnerName: "Puddles",
    peekCompanions: ["puddles", "whiskers", "sam"],
    hex: "#D95C86",
    darkInk: false,
    headline: "Listen closely, shape the story, and share with voice.",
    subcopy:
      "Connect oral rhythm, vowel sounds, read-aloud details, and mathematical thinking through structured song-anchored lessons.",
    reminderQuote: "Let rhythm carry the words before asking for the rule.",
    teacherNoteQuote:
      "Pair partners at eye level to echo-read one verse before bringing ideas back to the whole group.",
    featuredSong: {
      title: "Here's a Bunny",
      album: "Kathy Reid-Naiman · Spring Is Coming",
      focus: "Oral Language, Listening & Expression",
      youtubeUrl: "https://www.youtube.com/watch?v=3pcNSRUXkEc",
      merriweatherUrl: "https://kathyreidnaiman.com",
      lessonHref: "/grade/grade-one/ask-and-answer-questions-about-key-details-in-a-text-read-aloud",
    },
    setupChecklist: [
      "Select today's read-aloud or song lyric chart for shared viewing",
      "Set out partner talking cards and drawing slates",
      "Test outbound audio playback before gathering on the rug",
    ],
  },
  "grade-two": {
    gradeKey: "grade-two",
    gradeLabel: "Grade 2",
    ageBadge: "Ages 7–8",
    roomCode: "Workshop Yard",
    academicLead: "Collaborative Inquiry · Health & Movement",
    teacherKey: "mr-maisy",
    teacherName: "Mr Maisy",
    learnerKey: "hopper",
    learnerName: "Hopper",
    peekCompanions: ["hopper", "scout", "maisy"],
    hex: "#C45D62",
    darkInk: false,
    headline: "Build on each other's ideas, move with purpose, and notice patterns.",
    subcopy:
      "Practical Grade 2 sequences linking cooperative movement, Canadian nature songs, word study, and real-world problem solving.",
    reminderQuote: "Ask how a partner noticed it — then try their way together.",
    teacherNoteQuote:
      "Give teams two minutes to test the pattern with their hands before writing or explaining it.",
    featuredSong: {
      title: "Minnows In The Georgian Bay",
      album: "Kathy Reid-Naiman · Merriweather Records",
      focus: "Group Patterning, Habitat & Rhythm",
      youtubeUrl: "https://www.youtube.com/watch?v=nSNlARCcY_4",
      merriweatherUrl: "https://kathyreidnaiman.com",
      lessonHref: "/grade/grade-two/behavior-parents-and-offspring",
    },
    setupChecklist: [
      "Arrange floor space for small-group circle and partner work",
      "Gather counting manipulatives, coin sets, or word-part cards",
      "Queue Kathy Reid-Naiman's recording for the transition warm-up",
    ],
  },
};
