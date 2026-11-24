import rawKernel from "@/data/kernel.json";
import rawMarketing from "@/data/marketing.json";
import rawFeatures from "@/data/features.json";
import rawListingMeta from "@/data/listing-meta.json";
import type { Locale } from "@/lib/i18n";

type LangMap = Record<string, string>;

export const KERNEL = rawKernel as { languages: string[]; content: Record<string, LangMap> };
export const MARKETING = rawMarketing as {
  marketing: Record<
    string,
    Record<Locale, { eyebrow: string; headline: string; sub: string }>
  >;
  chips: Record<string, LangMap>;
};
export const FEATURES = rawFeatures as {
  pillars: Record<Locale, { title: string; bullets: string[] }[]>;
  closing: Record<Locale, { intro: string; premium: string; closing: string }>;
};
export const LISTING_META = rawListingMeta as Record<
  Locale,
  { name: string; short: string; subtitle: string; promo: string }
>;

/** Localized kernel value with EN fallback. */
export function kv(key: string, locale: Locale): string {
  const entry = KERNEL.content[key];
  if (!entry) return key;
  return entry[locale] ?? entry.en ?? Object.values(entry)[0] ?? key;
}

/* ------------------------------------------------------------------ */
/* Composed demo datasets (kernel names + deterministic demo values)   */
/* ------------------------------------------------------------------ */

export type DemoTask = {
  id: string;
  title: string;
  note?: string;
  tagKey: string;
  subjectKey: string;
  time: string;
  done: boolean;
  priority: 1 | 2 | 3;
};

export function demoTasks(locale: Locale): DemoTask[] {
  return [
    { id: "t1", title: kv("task.today_derivatives", locale), tagKey: "tag.review", subjectKey: "subject.math.name", time: "16:00", done: false, priority: 1 },
    { id: "t2", title: kv("task.today_past_paper", locale), note: kv("task.today_past_paper.note", locale), tagKey: "tag.past_paper", subjectKey: "subject.math.name", time: "17:30", done: false, priority: 1 },
    { id: "t3", title: kv("task.today_cards", locale), tagKey: "tag.cards", subjectKey: "subject.english.name", time: "21:00", done: true, priority: 2 },
    { id: "t4", title: kv("task.today_equilibrium", locale), tagKey: "tag.reading", subjectKey: "subject.chemistry.name", time: "19:00", done: false, priority: 2 },
    { id: "t5", title: kv("task.today_organize", locale), tagKey: "tag.organize", subjectKey: "subject.math.name", time: "22:00", done: false, priority: 3 },
  ];
}

export type DemoExam = {
  name: string;
  subjectKey: string;
  days: number;
  readiness: number;
  note?: string;
};

export function demoExams(locale: Locale): DemoExam[] {
  return [
    { name: kv("exam.math.name", locale), subjectKey: "subject.math.name", days: 1, readiness: 82, note: kv("exam.math.note", locale) },
    { name: kv("exam.chemistry.name", locale), subjectKey: "subject.chemistry.name", days: 9, readiness: 46 },
    { name: kv("exam.physics.name", locale), subjectKey: "subject.physics.name", days: 16, readiness: 30 },
  ];
}

export type DemoGoal = { label: string; note?: string; progress: number };

export function demoGoals(locale: Locale): DemoGoal[] {
  return [
    { label: kv("goal.midterms", locale), note: kv("goal.midterms.note", locale), progress: 74 },
    { label: kv("goal.weekly30", locale), progress: 63 },
    { label: kv("goal.gpa", locale), note: kv("goal.gpa.note", locale), progress: 55 },
  ];
}

export type DemoPlanBlock = {
  label: string;
  reason: string;
  time: string;
  minutes: number;
  kind: "review" | "drill" | "paper" | "break" | "cards" | "reading";
};

export function demoPlan(locale: Locale): { summary: string; blocks: DemoPlanBlock[] } {
  return {
    summary: kv("plan.today.summary", locale),
    blocks: [
      { label: kv("plan.block.morning_review.label", locale), reason: kv("plan.block.morning_review.reason", locale), time: "08:30", minutes: 45, kind: "review" },
      { label: kv("plan.block.quick_drills.label", locale), reason: kv("plan.block.quick_drills.reason", locale), time: "09:30", minutes: 30, kind: "drill" },
      { label: kv("plan.block.past_paper.label", locale), reason: kv("plan.block.past_paper.reason", locale), time: "10:30", minutes: 120, kind: "paper" },
      { label: kv("plan.block.break.label", locale), reason: kv("plan.block.break.reason", locale), time: "12:45", minutes: 40, kind: "break" },
      { label: kv("plan.block.deriv_rules.label", locale), reason: kv("plan.block.deriv_rules.reason", locale), time: "13:30", minutes: 50, kind: "review" },
      { label: kv("plan.block.equilibrium.label", locale), reason: kv("plan.block.equilibrium.reason", locale), time: "15:00", minutes: 45, kind: "reading" },
      { label: kv("plan.block.vocab_cards.label", locale), reason: kv("plan.block.vocab_cards.reason", locale), time: "21:00", minutes: 20, kind: "cards" },
    ],
  };
}

export function demoSessionGoals(locale: Locale): string[] {
  return [
    kv("session.goal.final_review", locale),
    kv("session.goal.deep_focus", locale),
    kv("session.goal.ten_problems", locale),
    kv("session.goal.finish_chapter", locale),
    kv("session.goal.understand_first", locale),
  ];
}

export function demoDistractions(locale: Locale): { key: string; label: string }[] {
  return ["whatsapp", "instagram", "sleepy", "noise", "thinking", "email", "videos"].map((k) => ({
    key: k,
    label: kv(`distract.${k}`, locale),
  }));
}

export type DemoSound = { id: string; label: string; volume: number; icon: string };

export function demoSounds(locale: Locale): DemoSound[] {
  return [
    { id: "rain", label: kv("sound.rain_cafe", locale), volume: 65, icon: "rain" },
    { id: "forest", label: kv("sound.dawn_forest", locale), volume: 30, icon: "forest" },
    { id: "fireplace", label: locale === "ar" ? "مدفأة دافئة" : locale === "ja" ? "暖炉" : locale === "de" ? "Knisterndes Feuer" : locale === "fr" ? "Feu de cheminée" : locale === "es" ? "Chimenea" : locale === "tr" ? "Şömine" : locale === "id" ? "Perapian" : "Cozy fireplace", volume: 0, icon: "fire" },
    { id: "cafe", label: locale === "ar" ? "همس المقهى" : locale === "ja" ? "カフェのざわめき" : locale === "de" ? "Café-Gemurmel" : locale === "fr" ? "Brouhaha de café" : locale === "es" ? "Murmullo de cafetería" : locale === "tr" ? "Kafe uğultusu" : locale === "id" ? "Riuh kafe" : "Café murmur", volume: 0, icon: "cafe" },
  ];
}

export function demoHabits(locale: Locale): { label: string; streak: number; done: boolean }[] {
  return [
    { label: kv("habit.cards", locale), streak: 12, done: true },
    { label: kv("habit.math", locale), streak: 5, done: false },
    { label: kv("habit.reading", locale), streak: 8, done: true },
    { label: kv("habit.workout", locale), streak: 3, done: false },
  ];
}

/* -------------------------- Flashcards ---------------------------- */

export type DemoCard = { front: string; back: string };

const PHYSICS_BACKS: Record<string, string> = {
  "pcard.coulomb_law": "F = k·q₁q₂/r²",
  "pcard.point_field": "E = k·q/r²",
  "pcard.field_def": "E = F/q",
  "pcard.point_potential": "V = k·q/r",
  "pcard.work_potential": "W = q·ΔV",
  "pcard.capacitor": "C = Q/V",
  "pcard.plate_capacitor": "C = ε₀·A/d",
  "pcard.capacitor_energy": "E = ½CV²",
  "pcard.coulomb_k": "k ≈ 8.99×10⁹ N·m²/C²",
  "pcard.epsilon0": "ε₀ ≈ 8.85×10⁻¹² C²/(N·m²)",
};

export type DemoDeck = {
  id: string;
  name: string;
  desc: string;
  accent: string;
  cards: DemoCard[];
};

const VOCAB_WORDS = [
  "accomplish", "significant", "develop", "environment", "establish",
  "evidence", "factor", "indicate", "interpret", "involve",
  "isolate", "maintain", "obtain", "participate", "perceive",
  "persist", "relevant", "reside", "structure", "theory",
];

const ELEMENTS = ["Na", "K", "Ca", "Fe", "Cu", "Zn", "Ag", "Au", "Pb", "Sn"];

const PHYSICS_ORDER = [
  "pcard.coulomb_law", "pcard.point_field", "pcard.field_def", "pcard.point_potential",
  "pcard.work_potential", "pcard.capacitor", "pcard.plate_capacitor",
  "pcard.capacitor_energy", "pcard.coulomb_k", "pcard.epsilon0",
  "pcard.field_lines", "pcard.superposition",
];

const PHYSICS_BACK_KEYS: Record<string, string> = {
  "pcard.field_lines": "pcard.field_lines.back",
  "pcard.superposition": "pcard.superposition.back",
};

export function demoDecks(locale: Locale): DemoDeck[] {
  return [
    {
      id: "vocab",
      name: kv("deck.vocab.name", locale),
      desc: kv("deck.vocab.desc", locale),
      accent: "teal",
      cards: VOCAB_WORDS.map((w) => ({
        front: w.charAt(0).toUpperCase() + w.slice(1),
        back: kv(`vocab.${w}`, locale),
      })),
    },
    {
      id: "physics",
      name: kv("deck.physics.name", locale),
      desc: kv("deck.physics.desc", locale),
      accent: "amber",
      cards: PHYSICS_ORDER.map((key) => ({
        front: kv(key, locale),
        back: PHYSICS_BACK_KEYS[key] ? kv(PHYSICS_BACK_KEYS[key], locale) : (PHYSICS_BACKS[key] ?? kv(key, locale)),
      })),
    },
    {
      id: "chem",
      name: kv("deck.chem.name", locale),
      desc: kv("deck.chem.desc", locale),
      accent: "rose",
      cards: ELEMENTS.map((sym) => ({
        front: sym,
        back: kv(`element.${sym}`, locale),
      })),
    },
  ];
}

/* -------------------------- Timetable ----------------------------- */

export type TimetableSlot = {
  day: number; // 0 = Sunday
  start: string;
  end: string;
  subject: string;
  room: string;
  teacher: string;
  week: "A" | "B";
  color: string;
};

export function demoTimetable(locale: Locale): TimetableSlot[] {
  const s = (k: string) => kv(k, locale);
  return [
    { day: 0, start: "09:00", end: "10:30", subject: s("subject.math.name"), room: s("room.main_hall"), teacher: s("teacher.math"), week: "A", color: "teal" },
    { day: 0, start: "10:45", end: "12:15", subject: s("subject.physics.name"), room: s("room.a08"), teacher: s("teacher.physics"), week: "A", color: "amber" },
    { day: 0, start: "13:00", end: "14:30", subject: s("subject.cs.name"), room: s("room.cs_lab"), teacher: s("teacher.cs"), week: "A", color: "fuchsia" },
    { day: 1, start: "09:00", end: "11:00", subject: s("subject.chemistry.name"), room: s("room.chem_lab"), teacher: s("teacher.chemistry"), week: "A", color: "rose" },
    { day: 1, start: "11:15", end: "12:45", subject: s("subject.english.name"), room: s("room.c201"), teacher: s("teacher.english"), week: "A", color: "orange" },
    { day: 2, start: "09:00", end: "10:30", subject: s("subject.math.name"), room: s("room.main_hall"), teacher: s("teacher.math"), week: "A", color: "teal" },
    { day: 2, start: "10:45", end: "12:15", subject: s("subject.biology.name"), room: s("room.c201"), teacher: s("teacher.native"), week: "A", color: "green" },
    { day: 3, start: "09:00", end: "11:00", subject: s("subject.physics.name"), room: s("room.physics_lab"), teacher: s("teacher.physics_lab"), week: "A", color: "amber" },
    { day: 3, start: "11:15", end: "12:45", subject: s("subject.history.name"), room: s("room.c201"), teacher: s("teacher.history"), week: "A", color: "stone" },
    { day: 4, start: "09:00", end: "10:30", subject: s("subject.native.name"), room: s("room.c201"), teacher: s("teacher.native"), week: "A", color: "orange" },
    { day: 4, start: "10:45", end: "12:15", subject: s("subject.math.name"), room: s("room.main_hall"), teacher: s("teacher.math"), week: "A", color: "teal" },
    { day: 4, start: "13:00", end: "14:30", subject: s("subject.cs.name"), room: s("room.cs_lab"), teacher: s("teacher.cs"), week: "B", color: "fuchsia" },
    { day: 1, start: "13:00", end: "14:30", subject: s("subject.biology.name"), room: s("room.chem_lab"), teacher: s("teacher.chemistry"), week: "B", color: "green" },
  ];
}

/* ---------------------------- Grades ------------------------------ */

export type DemoGrade = { label: string; score: number; weight: number; category: string };

export type SubjectGrades = {
  subject: string;
  color: string;
  grades: DemoGrade[];
  average: number;
};

export function demoGrades(locale: Locale): SubjectGrades[] {
  const s = (k: string) => kv(k, locale);
  const groups: { subject: string; color: string; grades: [string, number, number, string][] }[] = [
    {
      subject: s("subject.math.name"),
      color: "teal",
      grades: [
        [s("grade.math_quiz1"), 92, 20, "quiz"],
        [s("grade.math_quiz2"), 86, 20, "quiz"],
        [s("grade.math_quiz3"), 78, 20, "quiz"],
        [s("grade.math_hw1"), 95, 20, "homework"],
        [s("grade.math_hw2"), 90, 20, "homework"],
      ],
    },
    {
      subject: s("subject.physics.name"),
      color: "amber",
      grades: [
        [s("grade.phys_quiz"), 84, 25, "quiz"],
        [s("grade.phys_lab"), 96, 25, "lab"],
        [s("grade.phys_hw"), 88, 20, "homework"],
      ],
    },
    {
      subject: s("subject.chemistry.name"),
      color: "rose",
      grades: [
        [s("grade.chem_quiz"), 74, 40, "quiz"],
        [s("grade.chem_hw"), 85, 30, "homework"],
      ],
    },
    {
      subject: s("subject.biology.name"),
      color: "green",
      grades: [
        [s("grade.bio_quiz"), 81, 40, "quiz"],
        [s("grade.bio_lab"), 89, 30, "lab"],
      ],
    },
    {
      subject: s("subject.english.name"),
      color: "orange",
      grades: [
        [s("grade.eng_quiz"), 90, 40, "quiz"],
        [s("grade.eng_project"), 94, 40, "project"],
      ],
    },
  ];
  return groups.map((g) => {
    const totalW = g.grades.reduce((a, x) => a + x[2], 0);
    const avg = g.grades.reduce((a, x) => a + (x[1] * x[2]) / totalW, 0);
    return {
      subject: g.subject,
      color: g.color,
      average: Math.round(avg * 10) / 10,
      grades: g.grades.map(([label, score, weight, category]) => ({ label, score, weight, category })),
    };
  });
}

export function demoPersona(locale: Locale): string {
  return kv("persona.name", locale);
}

/* ------------------------- Marketing ------------------------------ */

export const CONCEPT_ORDER = [
  "focus", "coach", "timetable", "flashcards", "analytics", "grades", "privacy",
] as const;

export type ConceptId = (typeof CONCEPT_ORDER)[number];

export function conceptCopy(id: ConceptId | "hero", locale: Locale) {
  return MARKETING.marketing[id][locale] ?? MARKETING.marketing[id].en;
}

export function chipLabel(id: string, locale: Locale): string {
  const c = MARKETING.chips[id];
  if (!c) return id;
  return c[locale] ?? c.en ?? Object.values(c)[0];
}

export const CHIP_IDS = ["offline", "no_account", "eight_langs", "sm2"] as const;
