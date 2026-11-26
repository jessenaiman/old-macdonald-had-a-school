export const GRADE_KEY_MAP = {
  daycare: "daycare",
  preschool: "pre-school",
  kindergarten: "kindergarten",
  "grade-1": "grade-one",
  "grade-2": "grade-two",
} as const;

export type DatabaseGradeKey = keyof typeof GRADE_KEY_MAP;
export type CurriculumGradeKey = (typeof GRADE_KEY_MAP)[DatabaseGradeKey];
export type ContentCompleteness = "complete" | "planning-draft";

export type GradeInfo = {
  id: number;
  key: string;
  label: string;
  sortOrder: number | null;
};

export type SubjectInfo = {
  id: number;
  key: string;
  label: string;
  sortOrder: number | null;
};

export type GradeOverview = {
  gradeKey: CurriculumGradeKey;
  dbKey: DatabaseGradeKey;
  label: string;
  topicCount: number;
  subjects: string[];
};

export interface CurriculumMaterial {
  kind: "song" | "resource";
  id: number;
  role: "focus" | "supporting";
  title: string;
  useInPhase?: string | null;
  routineSlot?: string | null;
  teacherRationale?: string | null;
  lyrics?: string | null;
  actions?: string | null;
  instructions?: string | null;
  url?: string | null;
  sourceTitle?: string | null;
}

export interface CurriculumStandard {
  framework: string;
  code: string;
  fullText: string;
  frames?: string | null;
}

export interface CurriculumGrade {
  key?: string;
  label: string;
}

export interface CurriculumAsset {
  id: number;
  type: string;
  title: string;
  filePath: string | null;
  format: string | null;
}

export interface SuggestedCurriculumPlacement {
  planLabel: string;
  provenanceStatus: "source_backed" | "editorial" | "legacy_unverified";
  week: number | null;
  month: string | null;
  note: string | null;
}

export interface CurriculumLesson {
  id: number;
  slug: string;
  topic: string;
  title: string;
  summary: string | null;
  skill: string | null;
  category: string | null;
  sequence: number | null;
  subject: string;
  grades: CurriculumGrade[];
  circleTime: string | null;
  teacherTitleState: string | null;
  standards: CurriculumStandard[];
  tags: string[];
  materials: CurriculumMaterial[];
  assets: CurriculumAsset[];
  pacing: Array<{ week: number; month: string }>;
  suggestedPlacements: SuggestedCurriculumPlacement[];
}

export interface CurriculumTopicSummary {
  id: number;
  slug: string;
  title: string;
  canonicalTitle: string;
  summary: string | null;
  subject: string;
  category: string | null;
  grades: string[];
  materialCount: number;
  standardCount: number;
  teacherTitleState: string | null;
}

export type MarkdownMatchHint = {
  sourcePath: string;
  title: string | null;
  matchBasis: "exact-title" | "exact-slug";
};

export type SupplementarySource = {
  kind: string;
  sourcePath: string;
  title: string;
  url: string | null;
  limitation: string;
};

export type CurriculumTopic = {
  id: string;
  grade: CurriculumGradeKey;
  subject: string;
  category: string | null;
  sequence: number | null;
  title: string;
  skillStatement: string | null;
  standards: string | null;
  tags: string[];
  linkedSongs: string | null;
  linkedSongCount: number;
  linkedResources: string | null;
  circleTimeSlot: string | null;
  sourceType: "database";
  completeness: ContentCompleteness;
  markdownHints: MarkdownMatchHint[];
  supplementarySources: SupplementarySource[];
};

export type CurriculumTopicSearchResult = CurriculumTopic & {
  matchScope: "topic-fields" | "supplementary-source";
};

export type SongbookFilters = {
  q?: string;
  grade?: string;
  topic?: string;
  type?: string;
  actions?: boolean;
  chords?: boolean;
  verified?: boolean;
};

export type SongbookSong = {
  id: number;
  title: string;
  artist: string | null;
  sourceTitle: string | null;
  type: string | null;
  url: string | null;
  verified: boolean;
  hasActions: boolean;
  hasChords: boolean;
  recordingCount: number;
  grades: string[];
  topics: string[];
  preview: string | null;
};

export type SongbookFacets = {
  grades: { key: string; label: string }[];
  topics: { id: string; label: string }[];
  types: string[];
};

export type SongRecording = {
  id: number;
  artist: string;
  album: string | null;
  year: number | null;
  key: string | null;
  url: string | null;
  notes: string | null;
};

export type SongSection = {
  id: number;
  label: string | null;
  sectionType: string;
  lyrics: string;
  actions: string | null;
  actionScope: string | null;
  actionLineNumber: number | null;
  actionProvenance: string | null;
};

export type SongChordGuide = {
  id: number;
  sectionId: number | null;
  scope: string;
  lineNumber: number | null;
  progression: string;
  musicalKey: string | null;
  capo: string | null;
  tuning: string | null;
  meter: string | null;
  startingPitch: string | null;
  provenance: string;
  sourceNote: string | null;
};

export type SongAction = {
  id: string;
  sectionId: number | null;
  lineNumber: number | null;
  wording: string;
  sequence: number | null;
  classification: string | null;
  provenance: string | null;
  evidenceNote: string | null;
};

export type SongTopicLink = {
  id: number;
  label: string;
  grades: string[];
  rationale: string | null;
};

export type SongSourceCitation = {
  path: string;
  kind: string;
  state: string;
  relationship: string;
  locator: string | null;
  note: string | null;
};

export type SongDetail = {
  id: number;
  title: string;
  artist: string | null;
  sourceTitle: string | null;
  type: string | null;
  url: string | null;
  verified: boolean;
  educationalDomain: string | null;
  materialsNeeded: string | null;
  instructions: string | null;
  sections: SongSection[];
  chords: SongChordGuide[];
  actions: SongAction[];
  recordings: SongRecording[];
  topics: SongTopicLink[];
  sources: SongSourceCitation[];
};

export type SnapshotTopicRecord = {
  id: number;
  slug: string;
  canonicalTitle: string;
  title: string;
  summary: string | null;
  skill: string | null;
  category: string | null;
  sequence: number | null;
  subject: string;
  circleTime: string | null;
  teacherTitleState: string | null;
  grades: Array<{ key: string; label: string }>;
  standards: CurriculumStandard[];
  tags: string[];
  materials: CurriculumMaterial[];
  assets: CurriculumAsset[];
  pacing: Array<{ week: number; month: string }>;
  suggestedPlacements: SuggestedCurriculumPlacement[];
};

export type SnapshotSongRecord = SongDetail & {
  tags: string | null;
  hasActions: boolean;
  hasChords: boolean;
  preview: string | null;
  grades: string[];
  gradeKeys: string[];
};

export type CurriculumSnapshot = {
  schemaVersion: 1;
  generatedAt: string;
  source: "postgres" | "sqlite";
  grades: GradeInfo[];
  subjects: SubjectInfo[];
  topics: SnapshotTopicRecord[];
  songs: SnapshotSongRecord[];
};
