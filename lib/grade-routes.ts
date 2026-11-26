export const GRADE_KEYS = ["daycare", "pre-school", "kindergarten", "grade-one", "grade-two"] as const;

export type GradeKey = (typeof GRADE_KEYS)[number];

export function gradeKeysForLabel(label: string): GradeKey[] {
  const normalized = label.toLowerCase();
  const keys = new Set<GradeKey>();

  if (/daycare|ages?\s*1[-–]3/.test(normalized)) keys.add("daycare");
  if (/pre[- ]?school|ages?\s*1[-–]3|ages?\s*2[-–]4|ages?\s*2[-–]5/.test(normalized)) keys.add("pre-school");
  if (/kindergarten|ages?\s*2[-–]5/.test(normalized)) keys.add("kindergarten");
  if (/grade\s*1|grade[- ]one|grade\s*1[-–]2/.test(normalized)) keys.add("grade-one");
  if (/grade\s*2|grade[- ]two|grade\s*1[-–]2/.test(normalized)) keys.add("grade-two");

  return [...keys];
}

export function lessonHref(lesson: { slug: string; grade: string }, preferredGrade?: GradeKey) {
  const grades = gradeKeysForLabel(lesson.grade);
  const target = preferredGrade && grades.includes(preferredGrade) ? preferredGrade : grades[0] ?? "pre-school";
  return `/grade/${target}/${lesson.slug}`;
}

export function lessonIcon(...values: string[]) {
  const label = values.join(" ");
  if (/balance|equal weight|scale/i.test(label)) return "grade-two-balance-scale";
  if (/counted movement|freeze cue|stop and go|stepping/i.test(label)) return "physical-stepping-spots";
  if (/seed|sprout|growing pattern|plant/i.test(label)) return "garden-seed-trowel";
  if (/sort|sorting|classif|group by/i.test(label)) return "early-learning-blocks";
  if (/abacus|count|number|numeracy/i.test(label)) return "math-abacus-ruler";
  if (/measure|build|construction|stem|math/i.test(label)) return "math-building-icon";
  if (/curtain|stage|performance/i.test(label)) return "acting-stage-curtains";
  if (/mask|role.?play|character/i.test(label)) return "acting-theatre-masks";
  if (/story|companion/i.test(label)) return "acting-story-companions";
  if (/literacy|phonic|reading|writing|language|vocabulary|letter|vowel/i.test(label)) return "drama-storytelling-icon";
  if (/banjo|string instrument/i.test(label)) return "music-banjo";
  if (/fiddle|violin/i.test(label)) return "music-fiddle";
  if (/barn band|instruments?, sound|drum|steady beat|rhythm/i.test(label)) return "music-hand-drum";
  if (/ribbon|crossing|folk danc/i.test(label)) return "dance-crossing-ribbons";
  if (/turn|circle danc/i.test(label)) return "dance-turning-footprints";
  if (/dance|movement|motor/i.test(label)) return "physical-ball-rope";
  if (/music|song|\bsing(?:ing)?\b/i.test(label)) return "music-icon";
  if (/easel|brush|palette/i.test(label)) return "painting-easel";
  if (/handprint|finger paint|paint dot/i.test(label)) return "painting-handprint";
  if (/color|colour|visual art/i.test(label)) return "art-color-wheel";
  if (/art|photo|camera|drawing/i.test(label)) return "art-photography-icon";
  if (/watering|produce|vegetable|garden/i.test(label)) return "garden-watering-produce";
  if (/lunch|food|nutrition|healthy eating/i.test(label)) return "health-gingham-lunch";
  if (/health|nature|plant|science/i.test(label)) return "gardening-health-icon";
  if (/physical|sport|ball|rope/i.test(label)) return "physical-education-icon";
  if (/block|shape|early learning|fine motor/i.test(label)) return "early-learning-blocks";
  return "early-learning-icon";
}
