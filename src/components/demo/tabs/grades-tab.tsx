"use client";

/**
 * "Grades" tab: two summary stat cards (weighted average + GPA on the 4.0
 * scale), an animated exam-readiness ring for the next exam, and a per-subject
 * accordion with grade rows (category chip, score, mini bar, trophy on the
 * top score). All numbers flow through fmtNum for Eastern Arabic numerals.
 */

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, GraduationCap, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { demoExams, demoGrades } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { accent, Bar, CardShell, Chip, Dot } from "../demo-helpers";

const READINESS_R = 26;
const READINESS_C = 2 * Math.PI * READINESS_R;

export default function GradesTab() {
  const { t, locale, fmtNum } = useI18n();

  const subjects = useMemo(() => demoGrades(locale), [locale]);
  const exam = useMemo(() => demoExams(locale)[0], [locale]);

  const weightedAvg =
    subjects.reduce((acc, s) => acc + s.average, 0) / subjects.length;
  const gpa = (weightedAvg / 100) * 4;

  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3 pb-4">
      {/* header */}
      <header className="flex items-center gap-1.5 px-1">
        <GraduationCap className="size-4 text-teal-700" aria-hidden="true" />
        <h3 className="text-sm font-bold text-stone-900">{t.demo.grades.title}</h3>
      </header>

      {/* summary stats */}
      <div className="grid grid-cols-2 gap-2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl border border-stone-200/70 bg-white p-3 shadow-sm"
        >
          <p className="text-[9px] font-bold uppercase tracking-wide text-stone-400">
            {t.demo.grades.weightedAvg}
          </p>
          <p className="tnum mt-1 text-2xl font-extrabold leading-none text-stone-900">
            {fmtNum(weightedAvg.toFixed(1))}
            <span className="text-[10px] font-bold text-stone-400"> /100</span>
          </p>
          <Bar value={weightedAvg} className="mt-2 h-1" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="rounded-2xl border border-teal-200/80 bg-teal-50/60 p-3 shadow-sm"
        >
          <p className="text-[9px] font-bold uppercase tracking-wide text-teal-700/80">
            {t.demo.grades.gpa}
          </p>
          <p className="tnum mt-1 text-2xl font-extrabold leading-none text-teal-800">
            {fmtNum(gpa.toFixed(2))}
            <span className="text-[10px] font-bold text-teal-600/70"> /4.0</span>
          </p>
          <Bar value={(gpa / 4) * 100} className="mt-2 h-1 bg-teal-100" />
        </motion.div>
      </div>

      {/* exam readiness */}
      <CardShell className="p-3.5">
        <div className="flex items-center gap-3.5">
          <div className="relative size-16 shrink-0">
            <svg viewBox="0 0 64 64" className="size-full -rotate-90" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={READINESS_R}
                fill="none"
                strokeWidth="6"
                className="timer-ring-track"
              />
              <motion.circle
                cx="32"
                cy="32"
                r={READINESS_R}
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                stroke="#0f766e"
                strokeDasharray={READINESS_C}
                initial={{ strokeDashoffset: READINESS_C }}
                animate={{ strokeDashoffset: READINESS_C * (1 - exam.readiness / 100) }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="tnum text-[13px] font-extrabold text-teal-800">
                {fmtNum(exam.readiness)}%
              </span>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-wide text-stone-400">
              {t.demo.grades.readiness}
            </p>
            <p className="truncate text-[13px] font-bold text-stone-900">{exam.name}</p>
            <p className="mt-0.5 text-[10px] font-medium text-stone-500">
              {t.demo.grades.examIn}{" "}
              <span className="tnum font-extrabold text-teal-700">{fmtNum(exam.days)}</span>{" "}
              {t.demo.grades.days}
            </p>
          </div>
        </div>
      </CardShell>

      {/* per-subject accordion */}
      <CardShell className="p-2.5">
        <ul className="divide-y divide-stone-100">
          {subjects.map((subject, idx) => {
            const a = accent(subject.color);
            const open = openIdx === idx;
            const topScore = Math.max(...subject.grades.map((g) => g.score));
            return (
              <li key={subject.subject}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-2 py-2 text-start"
                >
                  <Dot color={subject.color} className="size-2.5" />
                  <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-stone-800">
                    {subject.subject}
                  </span>
                  <span
                    className={cn(
                      "tnum shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                      a.soft,
                      a.softText,
                    )}
                  >
                    {fmtNum(subject.average.toFixed(1))}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 shrink-0 text-stone-400 transition-transform duration-300",
                      open && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-1.5 pb-2.5 ps-4">
                        {subject.grades.map((grade) => (
                          <li key={grade.label} className="flex items-center gap-1.5">
                            {grade.score === topScore ? (
                              <Trophy
                                className="size-3 shrink-0 text-amber-500"
                                aria-label={t.demo.cards.master}
                              />
                            ) : (
                              <span className="size-3 shrink-0" aria-hidden="true" />
                            )}
                            <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-stone-600">
                              {grade.label}
                            </span>
                            <Chip className="bg-stone-100 text-stone-500">{grade.category}</Chip>
                            <span className="tnum w-6 text-end text-[10.5px] font-bold text-stone-800">
                              {fmtNum(grade.score)}
                            </span>
                            <Bar
                              value={grade.score}
                              className="h-1 w-9"
                              barClassName={a.dot}
                            />
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </CardShell>
    </div>
  );
}
