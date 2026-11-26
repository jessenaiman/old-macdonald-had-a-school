import "server-only";

import fs from "node:fs";
import path from "node:path";
import type {
  CurriculumSnapshot,
  GradeInfo,
  SnapshotSongRecord,
  SnapshotTopicRecord,
} from "./types";

const SNAPSHOT_PATH = process.env.CURRICULUM_SNAPSHOT_PATH
  ? path.resolve(process.env.CURRICULUM_SNAPSHOT_PATH)
  : path.join(process.cwd(), "data", "curriculum-snapshot.json");

export type IndexedSnapshot = {
  snapshot: CurriculumSnapshot;
  gradesByKey: Map<string, GradeInfo>;
  topicsById: Map<number, SnapshotTopicRecord>;
  topicsBySlug: Map<string, SnapshotTopicRecord[]>;
  songsById: Map<number, SnapshotSongRecord>;
};

let cached: IndexedSnapshot | undefined;

export function getIndexedSnapshot(): IndexedSnapshot {
  if (cached) return cached;

  const raw = fs.readFileSync(SNAPSHOT_PATH, "utf8");
  const snapshot = JSON.parse(raw) as CurriculumSnapshot;

  const gradesByKey = new Map<string, GradeInfo>();
  for (const grade of snapshot.grades) {
    gradesByKey.set(grade.key, grade);
  }

  const topicsById = new Map<number, SnapshotTopicRecord>();
  const topicsBySlug = new Map<string, SnapshotTopicRecord[]>();
  for (const topic of snapshot.topics) {
    topicsById.set(topic.id, topic);
    const list = topicsBySlug.get(topic.slug);
    if (list) list.push(topic);
    else topicsBySlug.set(topic.slug, [topic]);
  }

  const songsById = new Map<number, SnapshotSongRecord>();
  for (const song of snapshot.songs) {
    songsById.set(song.id, song);
  }

  cached = { snapshot, gradesByKey, topicsById, topicsBySlug, songsById };
  return cached;
}
