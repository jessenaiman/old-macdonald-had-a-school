import "server-only";

import { fetchCurriculumApi } from "./api-client";
import { getIndexedSnapshot } from "./snapshot";
import {
  GRADE_KEY_MAP,
  type CurriculumGradeKey,
  type CurriculumLesson,
  type CurriculumTopic,
  type CurriculumTopicSearchResult,
  type CurriculumTopicSummary,
  type DatabaseGradeKey,
  type GradeOverview,
  type SnapshotSongRecord,
  type SnapshotTopicRecord,
  type SongbookFacets,
  type SongbookFilters,
  type SongbookSong,
  type SongDetail,
} from "./types";

export * from "./types";

// ── Grade Helpers ───────────────────────────────────────────────────────────

function dbGradeFor(grade: CurriculumGradeKey): DatabaseGradeKey | undefined {
  return (Object.entries(GRADE_KEY_MAP) as [DatabaseGradeKey, CurriculumGradeKey][]).find(
    ([, routeKey]) => routeKey === grade,
  )?.[0];
}

function routeGradeFor(dbKey: string): CurriculumGradeKey | undefined {
  return GRADE_KEY_MAP[dbKey as DatabaseGradeKey];
}

function toCurriculumLesson(record: SnapshotTopicRecord): CurriculumLesson {
  return {
    id: record.id,
    slug: record.slug,
    topic: record.canonicalTitle,
    title: record.title,
    summary: record.summary,
    skill: record.skill,
    category: record.category,
    sequence: record.sequence,
    subject: record.subject,
    grades: record.grades,
    circleTime: record.circleTime,
    teacherTitleState: record.teacherTitleState,
    standards: record.standards,
    tags: record.tags,
    materials: record.materials,
    assets: record.assets,
    pacing: record.pacing,
    suggestedPlacements: record.suggestedPlacements,
  };
}

function toCurriculumTopic(record: SnapshotTopicRecord, grade: CurriculumGradeKey): CurriculumTopic {
  const songs = record.materials.filter((m) => m.kind === "song");
  const resources = record.materials.filter((m) => m.kind === "resource");
  return {
    id: String(record.id),
    grade,
    subject: record.subject,
    category: record.category,
    sequence: record.sequence,
    title: record.canonicalTitle,
    skillStatement: record.skill,
    standards:
      record.standards.length > 0
        ? record.standards.map((s) => `${s.code} (${s.framework})`).join("; ")
        : null,
    tags: record.tags,
    linkedSongs: songs.length > 0 ? songs.map((s) => s.title).join("; ") : null,
    linkedSongCount: songs.length,
    linkedResources: resources.length > 0 ? resources.map((r) => r.title).join("; ") : null,
    circleTimeSlot: record.circleTime,
    sourceType: "database",
    completeness: "planning-draft",
    markdownHints: [],
    supplementarySources: [],
  };
}

function toSongSummary(song: SnapshotSongRecord): SongbookSong {
  return {
    id: song.id,
    title: song.title,
    artist: song.artist,
    sourceTitle: song.sourceTitle,
    type: song.type,
    url: song.url,
    verified: song.verified,
    hasActions: song.hasActions,
    hasChords: song.hasChords,
    recordingCount: song.recordings.length,
    grades: song.grades,
    topics: song.topics.map((t) => t.label),
    preview: song.preview,
  };
}

function toSongDetail(song: SnapshotSongRecord): SongDetail {
  return {
    id: song.id,
    title: song.title,
    artist: song.artist,
    sourceTitle: song.sourceTitle,
    type: song.type,
    url: song.url,
    verified: song.verified,
    educationalDomain: song.educationalDomain,
    materialsNeeded: song.materialsNeeded,
    instructions: song.instructions,
    sections: song.sections,
    chords: song.chords,
    actions: song.actions,
    recordings: song.recordings,
    topics: song.topics,
    sources: song.sources,
  };
}

// ── Public Contract: Grades & Topics ────────────────────────────────────────

export function getGradeOverview(grade: CurriculumGradeKey): GradeOverview | null {
  const dbKey = dbGradeFor(grade);
  if (!dbKey) return null;

  const { gradesByKey, snapshot } = getIndexedSnapshot();
  const gradeInfo = gradesByKey.get(dbKey);
  if (!gradeInfo) return null;

  const gradeTopics = snapshot.topics.filter((t) => t.grades.some((g) => g.key === dbKey));
  const subjects = [...new Set(gradeTopics.map((t) => t.subject).filter(Boolean))].sort();

  return {
    gradeKey: grade,
    dbKey,
    label: gradeInfo.label,
    topicCount: gradeTopics.length,
    subjects,
  };
}

export function getGradeTopics(
  grade: CurriculumGradeKey,
  options?: { subject?: string },
): CurriculumTopicSummary[] {
  const dbKey = dbGradeFor(grade);
  if (!dbKey) return [];

  const { snapshot } = getIndexedSnapshot();
  const subjectFilter = options?.subject?.trim().toLowerCase();

  return snapshot.topics
    .filter((topic) => {
      if (!topic.grades.some((g) => g.key === dbKey)) return false;
      if (subjectFilter && !topic.subject.toLowerCase().includes(subjectFilter)) return false;
      return true;
    })
    .map((topic) => ({
      id: topic.id,
      slug: topic.slug,
      title: topic.title,
      canonicalTitle: topic.canonicalTitle,
      summary: topic.summary,
      subject: topic.subject,
      category: topic.category,
      grades: topic.grades.map((g) => g.label),
      materialCount: topic.materials.length,
      standardCount: topic.standards.length,
      teacherTitleState: topic.teacherTitleState,
    }));
}

export function curriculumTopicHref(topic: Pick<CurriculumTopicSummary, "id" | "slug">) {
  return `/topics/${topic.id}-${topic.slug}`;
}

export function getCurriculumLesson(topicId: number): CurriculumLesson | null {
  const record = getIndexedSnapshot().topicsById.get(topicId);
  return record ? toCurriculumLesson(record) : null;
}

export function getCurriculumLessonBySlug(slug: string): CurriculumLesson | null {
  const { topicsById, topicsBySlug } = getIndexedSnapshot();
  const idMatch = /^(\d+)-/.exec(slug);
  if (idMatch) {
    const record = topicsById.get(Number(idMatch[1]));
    return record ? toCurriculumLesson(record) : null;
  }

  const matches = topicsBySlug.get(slug) ?? [];
  return matches.length === 1 ? toCurriculumLesson(matches[0]) : null;
}

export function getCurriculumLessonByTitleAndGrade(
  topicTitle: string,
  gradeLabel: string,
): CurriculumLesson | null {
  const normalized = topicTitle.trim();
  if (!normalized) return null;

  const { snapshot } = getIndexedSnapshot();
  const match = snapshot.topics.find(
    (topic) =>
      topic.canonicalTitle === normalized && topic.grades.some((g) => g.label === gradeLabel),
  );
  return match ? toCurriculumLesson(match) : null;
}

const STAND_IN_STOP_WORDS = new Set([
  "and",
  "or",
  "the",
  "a",
  "an",
  "to",
  "of",
  "in",
  "for",
  "with",
  "within",
]);

export function getCurriculumLessonStandIn(
  lessonTitle: string,
  gradeLabel: string,
): CurriculumLesson | null {
  const wantedWords = lessonTitle
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2 && !STAND_IN_STOP_WORDS.has(word));
  if (wantedWords.length === 0) return null;

  const { snapshot } = getIndexedSnapshot();
  const scored = snapshot.topics
    .filter((topic) => topic.grades.some((g) => g.label === gradeLabel))
    .map((candidate) => {
      const haveWords = candidate.canonicalTitle
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !STAND_IN_STOP_WORDS.has(word));
      let overlap = 0;
      for (const word of wantedWords) {
        if (haveWords.includes(word)) overlap += 1;
      }
      return {
        candidate,
        overlap,
        share: haveWords.length > 0 ? overlap / haveWords.length : 0,
      };
    })
    .filter((entry) => entry.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || b.share - a.share);

  const best = scored[0];
  const runnerUp = scored[1];
  if (!best) return null;
  if (runnerUp && runnerUp.overlap === best.overlap && runnerUp.share === best.share) return null;
  if (best.share < 0.5) return null;
  return toCurriculumLesson(best.candidate);
}

export function getAllCurriculumLessons(): Array<{ id: number; topic: string; slug: string }> {
  return getIndexedSnapshot()
    .snapshot.topics.map((t) => ({ id: t.id, topic: t.canonicalTitle, slug: t.slug }))
    .sort((a, b) => a.topic.localeCompare(b.topic));
}

export function listCurriculumTopics(): CurriculumTopicSummary[] {
  return getIndexedSnapshot().snapshot.topics.map((topic) => ({
    id: topic.id,
    slug: topic.slug,
    title: topic.title,
    canonicalTitle: topic.canonicalTitle,
    summary: topic.summary,
    subject: topic.subject,
    category: topic.category,
    grades: topic.grades.map((g) => g.label),
    materialCount: topic.materials.length,
    standardCount: topic.standards.length,
    teacherTitleState: topic.teacherTitleState,
  }));
}

export function getCurriculumTopic(
  idOrSlug: string,
  grade: CurriculumGradeKey,
): CurriculumTopic | undefined {
  const dbKey = dbGradeFor(grade);
  if (!dbKey) return undefined;

  const { topicsById, topicsBySlug } = getIndexedSnapshot();
  if (/^\d+$/.test(idOrSlug)) {
    const byId = topicsById.get(Number(idOrSlug));
    if (byId && byId.grades.some((g) => g.key === dbKey)) {
      return toCurriculumTopic(byId, grade);
    }
    return undefined;
  }

  const slugMatches = (topicsBySlug.get(idOrSlug) ?? []).filter((t) =>
    t.grades.some((g) => g.key === dbKey),
  );
  return slugMatches.length === 1 ? toCurriculumTopic(slugMatches[0], grade) : undefined;
}

const SEARCH_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "for",
  "from",
  "find",
  "include",
  "includes",
  "in",
  "is",
  "it",
  "lesson",
  "must",
  "of",
  "or",
  "result",
  "results",
  "that",
  "the",
  "their",
  "this",
  "to",
  "use",
  "uses",
  "using",
  "with",
]);

function tokenizeQuery(query: string): string[] {
  return [
    ...new Set(
      query
        .toLowerCase()
        .replaceAll("&", " and ")
        .split(/[^a-z0-9]+/)
        .filter((term) => term.length > 1 && !SEARCH_STOP_WORDS.has(term)),
    ),
  ];
}

export function searchCurriculumTopics({
  query,
  grade,
}: {
  query: string;
  grade?: CurriculumGradeKey;
}): CurriculumTopicSearchResult[] {
  const dbKey = grade ? dbGradeFor(grade) : undefined;
  if (grade && !dbKey) return [];

  const terms = tokenizeQuery(query);
  const { snapshot } = getIndexedSnapshot();

  const matches: Array<{ topic: SnapshotTopicRecord; gradeKey: CurriculumGradeKey; score: number }> = [];

  for (const topic of snapshot.topics) {
    const matchingGrade = dbKey
      ? topic.grades.find((g) => g.key === dbKey)
      : topic.grades.find((g) => Boolean(routeGradeFor(g.key)));
    if (!matchingGrade) continue;

    const resolvedGrade = routeGradeFor(matchingGrade.key);
    if (!resolvedGrade) continue;

    if (terms.length === 0) {
      matches.push({ topic, gradeKey: resolvedGrade, score: 1 });
      continue;
    }

    const weighted: Array<[string | null | undefined, number]> = [
      [topic.canonicalTitle, 8],
      [topic.title, 8],
      [topic.subject, 5],
      [topic.category, 4],
      [topic.skill, 3],
      [topic.tags.join(" "), 3],
      [topic.standards.map((s) => `${s.code} ${s.fullText}`).join(" "), 1],
    ];

    const score = terms.reduce(
      (sum, term) =>
        sum +
        weighted.reduce(
          (acc, [field, weight]) => (field?.toLowerCase().includes(term) ? acc + weight : acc),
          0,
        ),
      0,
    );

    if (score > 0) {
      matches.push({ topic, gradeKey: resolvedGrade, score });
    }
  }

  return matches
    .sort(
      (a, b) =>
        b.score - a.score ||
        (a.topic.sequence ?? Number.MAX_SAFE_INTEGER) -
          (b.topic.sequence ?? Number.MAX_SAFE_INTEGER) ||
        a.topic.canonicalTitle.localeCompare(b.topic.canonicalTitle),
    )
    .slice(0, 40)
    .map(({ topic, gradeKey }) => ({
      ...toCurriculumTopic(topic, gradeKey),
      matchScope: "topic-fields" as const,
    }));
}

// ── Public Contract: Songbook ───────────────────────────────────────────────

export function getSongFacets(): SongbookFacets {
  const { snapshot } = getIndexedSnapshot();
  const topicMap = new Map<string, string>();
  const typesSet = new Set<string>();

  for (const song of snapshot.songs) {
    if (song.type && song.type.trim()) typesSet.add(song.type.trim());
    for (const topic of song.topics) {
      const id = topic.label.trim().toLowerCase();
      if (id && !topicMap.has(id)) topicMap.set(id, topic.label.trim());
    }
  }

  return {
    grades: snapshot.grades.map((g) => ({ key: g.key, label: g.label })),
    topics: [...topicMap.entries()]
      .map(([id, label]) => ({ id, label }))
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: "base" })),
    types: [...typesSet].sort((a, b) => a.localeCompare(b)),
  };
}

export function listSongs(filters: SongbookFilters = {}): SongbookSong[] {
  const { snapshot } = getIndexedSnapshot();
  const q = filters.q?.trim().toLowerCase() ?? "";
  const grade = filters.grade?.trim() ?? "";
  const topic = filters.topic?.trim().toLowerCase() ?? "";
  const type = filters.type?.trim() ?? "";

  const matched = snapshot.songs.filter((song) => {
    if (q) {
      const hay = [
        song.title,
        song.artist ?? "",
        song.tags ?? "",
        song.sections.map((s) => s.lyrics).join("\n"),
      ]
        .join("\n")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (grade && !song.gradeKeys.includes(grade)) return false;
    if (topic && !song.topics.some((t) => t.label.trim().toLowerCase() === topic)) return false;
    if (type && song.type !== type) return false;
    if (filters.actions && !song.hasActions) return false;
    if (filters.chords && !song.hasChords) return false;
    if (filters.verified && !song.verified) return false;
    return true;
  });

  return matched.slice(0, 240).map(toSongSummary);
}

export function getSongById(id: number): SongDetail | null {
  const record = getIndexedSnapshot().songsById.get(id);
  return record ? toSongDetail(record) : null;
}

/** Optional live fetch against local curriculum-api when CURRICULUM_API_URL is set. */
export async function fetchSongByIdLive(id: number): Promise<SongDetail | null> {
  const live = await fetchCurriculumApi<SongDetail>(`/api/songs/${id}`);
  return live ?? getSongById(id);
}

/** Backwards-compatible aliases used by existing routes until S-4 consolidates them. */
export const getSongbookFacets = getSongFacets;
export const listSongbookSongs = listSongs;
export const getSongbookSong = getSongById;

// ── Markdown Export Helpers ─────────────────────────────────────────────────

export function renderTopicMarkdown(
  topic: CurriculumTopic,
  curriculumLesson: CurriculumLesson | null,
): string {
  const lines: string[] = [
    `# ${topic.title}`,
    "",
    `- Grade: ${topic.grade}`,
    `- Subject: ${topic.subject}`,
    ...(topic.category ? [`- Category: ${topic.category}`] : []),
    ...(topic.skillStatement ? [`- Skill: ${topic.skillStatement}`] : []),
    ...(topic.standards ? [`- Standards: ${topic.standards}`] : []),
    ...(topic.circleTimeSlot ? [`- Circle time: ${topic.circleTimeSlot}`] : []),
    `- Source: curriculum-snapshot · topic ${topic.id}`,
  ];

  if (curriculumLesson && curriculumLesson.materials.length > 0) {
    lines.push("", "## Linked lesson materials");
    for (const material of curriculumLesson.materials) {
      const label = material.url ? `[${material.title}](${material.url})` : material.title;
      const details = [
        material.role === "focus" ? "focus material" : "support material",
        material.useInPhase,
        material.routineSlot,
        material.teacherRationale,
      ]
        .filter(Boolean)
        .join("; ");
      lines.push(`- ${label}${details ? ` — ${details}` : ""}`);
    }
  }

  return `${lines.join("\n")}\n`;
}

export function renderSongMarkdown(song: SongDetail): string {
  const lyrics = song.sections
    .map((section) => (section.label ? `### ${section.label}\n\n${section.lyrics}` : section.lyrics))
    .filter(Boolean)
    .join("\n\n");

  const lines: string[] = [
    `# ${song.title}`,
    "",
    ...(song.artist ? [`- Artist: ${song.artist}`] : []),
    ...(song.type ? [`- Type: ${song.type}`] : []),
    ...(song.url ? [`- Link: ${song.url}`] : []),
    ...(song.educationalDomain ? [`- Learning focus: ${song.educationalDomain}`] : []),
    `- Source: curriculum-snapshot · song ${song.id}`,
    "",
    "## Lyrics",
    "",
    lyrics || "Lyrics have not been transcribed yet.",
  ];

  if (song.recordings.length > 0) {
    lines.push("", "## Recordings");
    for (const rec of song.recordings) {
      const desc = [rec.artist, rec.album, rec.year].filter(Boolean).join(" — ");
      lines.push(rec.url ? `- [${desc}](${rec.url})` : `- ${desc}`);
    }
  }

  return `${lines.join("\n")}\n`;
}
