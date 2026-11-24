"use client";

/**
 * "Today" tab: hour-aware greeting + localized date, next-exam countdown hero
 * with readiness bar, today's plan timeline, tappable task list with live
 * progress, and a habit streak grid. All data comes from the app's real demo
 * dataset (src/lib/kernel.ts) and re-resolves when the locale changes.
 */

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Check,
  Flame,
  ListChecks,
  MoonStar,
  Sun,
  Sunrise,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  demoExams,
  demoHabits,
  demoPersona,
  demoPlan,
  demoTasks,
  kv,
  type DemoTask,
} from "@/lib/kernel";
import { cn } from "@/lib/utils";
import {
  Bar,
  CardShell,
  CardTitle,
  Chip,
  DATE_LOCALES,
  Dot,
  accent,
  kindAccent,
  subjectAccentName,
} from "../demo-helpers";

export default function HomeTab() {
  const { t, locale, fmtNum } = useI18n();

  /* SSR-safe clock: deterministic default, corrected after mount */
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // client-only clock for the time-aware greeting (avoids SSR mismatch)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
  }, []);
  const hour = now ? now.getHours() : 9;

  const greeting =
    hour < 12 ? t.demo.home.morning : hour < 18 ? t.demo.home.afternoon : t.demo.home.evening;
  const GreetIcon = hour < 12 ? Sunrise : hour < 18 ? Sun : MoonStar;

  const dateStr = useMemo(
    () =>
      now
        ? new Intl.DateTimeFormat(DATE_LOCALES[locale], {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(now)
        : null,
    [locale, now],
  );

  const persona = demoPersona(locale);
  const exam = useMemo(() => demoExams(locale)[0], [locale]);
  const plan = useMemo(() => demoPlan(locale), [locale]);
  const tasks = useMemo(() => demoTasks(locale), [locale]);
  const habits = useMemo(() => demoHabits(locale), [locale]);

  /* task toggles keyed by stable ids, so they survive language switches */
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const isDone = (task: DemoTask) => overrides[task.id] ?? task.done;
  const doneCount = tasks.filter(isDone).length;
  const toggle = (id: string) => {
    const base = tasks.find((x) => x.id === id)?.done ?? false;
    setOverrides((prev) => ({ ...prev, [id]: !(prev[id] ?? base) }));
  };

  const examAccentName = subjectAccentName(exam.subjectKey);
  const maxStreak = Math.max(...habits.map((h) => h.streak));

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3 pb-4">
      {/* greeting */}
      <header className="flex items-center gap-2.5 px-1">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-teal-700 to-teal-600 text-white shadow-sm">
          <GreetIcon className="size-4.5" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold leading-tight text-stone-900">
            {greeting}, {persona}
          </p>
          <p className="truncate text-[10px] font-medium text-stone-400">
            {dateStr ?? "\u00A0"}
          </p>
        </div>
      </header>

      {/* next exam countdown hero */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl bg-linear-to-br from-teal-800 via-teal-700 to-teal-600 p-3.5 text-white shadow-md shadow-teal-900/20"
      >
        <div
          className="absolute -end-10 -top-12 size-32 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-14 -start-6 size-28 rounded-full bg-amber-300/15"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-teal-100/90">
            {t.demo.home.nextExam}
          </p>
          <div className="mt-1 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold leading-tight">{exam.name}</h3>
              <Chip className="mt-1.5 bg-white/15 text-white/95">
                <Dot color={examAccentName} className="size-1.5 bg-teal-300" />
                {kv(exam.subjectKey, locale)}
              </Chip>
            </div>
            <div className="shrink-0 text-end">
              <div className="tnum text-4xl font-extrabold leading-none">
                {fmtNum(exam.days)}
              </div>
              <p className="mt-1 text-[10px] font-medium text-teal-100">
                {exam.days === 1 ? t.demo.home.day : t.demo.home.daysLeft}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="tnum text-[10px] font-bold text-amber-200">
              {fmtNum(exam.readiness)}%
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${exam.readiness}%` }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                className="h-full rounded-full bg-linear-to-r from-amber-300 to-amber-200"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* today's plan */}
      <CardShell className="p-3">
        <CardTitle
          icon={<BookOpen className="size-3.5 text-teal-700" aria-hidden="true" />}
          title={t.demo.home.plan}
        />
        <p className="mb-2.5 text-[9.5px] font-medium leading-snug text-stone-400">
          {plan.summary}
        </p>
        <div className="relative">
          {plan.blocks.slice(0, 4).map((block, i, arr) => {
            const a = kindAccent(block.kind);
            return (
              <div
                key={block.time}
                className="relative flex items-start gap-2 pb-2.5 ps-4 last:pb-0"
              >
                {i < arr.length - 1 && (
                  <span
                    className="absolute bottom-0 start-[5px] top-3 w-px bg-stone-200"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={cn(
                    "absolute start-0 top-1 size-[11px] rounded-full border-2 border-white shadow-sm",
                    a.dot,
                  )}
                  aria-hidden="true"
                />
                <span className="tnum w-9 shrink-0 pt-0.5 text-[10px] font-bold text-stone-500">
                  {fmtNum(block.time)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11.5px] font-semibold leading-tight text-stone-800">
                    {block.label}
                  </p>
                  <p className="truncate text-[9.5px] text-stone-400">{block.reason}</p>
                </div>
                <span className="tnum shrink-0 rounded-full bg-stone-100 px-1.5 py-0.5 text-[9px] font-bold text-stone-500">
                  {fmtNum(block.minutes)} {t.common.min}
                </span>
              </div>
            );
          })}
        </div>
      </CardShell>

      {/* tasks */}
      <CardShell className="p-3">
        <CardTitle
          icon={<ListChecks className="size-3.5 text-teal-700" aria-hidden="true" />}
          title={t.demo.home.tasks}
          end={
            <span className="tnum text-[10px] font-bold text-teal-700">
              {t.demo.home.progress} {fmtNum(doneCount)}/{fmtNum(tasks.length)}
            </span>
          }
        />
        <Bar
          value={(doneCount / tasks.length) * 100}
          className="mb-2 h-1"
        />
        <ul className="-my-1 divide-y divide-stone-100">
          {tasks.map((task) => {
            const done = isDone(task);
            const aName = subjectAccentName(task.subjectKey);
            const a = accent(aName);
            return (
              <li key={task.id} className="flex items-start gap-2.5 py-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={task.title}
                  onClick={() => toggle(task.id)}
                  className={cn(
                    "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200",
                    done
                      ? "border-teal-600 bg-teal-600"
                      : "border-stone-300 bg-white hover:border-teal-400 active:border-teal-500",
                  )}
                >
                  {done && (
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20 }}
                      className="flex items-center justify-center"
                    >
                      <Check className="size-3 text-white" strokeWidth={3.5} aria-hidden="true" />
                    </motion.span>
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-[12px] font-semibold leading-snug transition-colors duration-200",
                      done
                        ? "text-stone-400 line-through decoration-stone-300"
                        : "text-stone-800",
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <Dot color={aName} className="size-1.5" />
                    <Chip className={cn(a.soft, a.softText)}>{kv(task.tagKey, locale)}</Chip>
                    <span className="tnum ms-auto shrink-0 text-[9px] font-bold text-stone-400">
                      {fmtNum(task.time)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </CardShell>

      {/* habit streaks */}
      <CardShell className="p-3">
        <CardTitle
          icon={<Flame className="size-3.5 text-amber-500" aria-hidden="true" />}
          title={t.demo.home.streak}
          end={
            <span className="tnum text-[10px] font-bold text-amber-600">
              {fmtNum(maxStreak)} {t.demo.home.days}
            </span>
          }
        />
        <div className="grid grid-cols-2 gap-1.5">
          {habits.map((habit) => (
            <div
              key={habit.label}
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-2 py-1.5",
                habit.done ? "border-teal-200 bg-teal-50" : "border-stone-200 bg-white",
              )}
            >
              <Flame
                className={cn(
                  "size-3.5 shrink-0",
                  habit.done ? "text-teal-600" : "text-stone-300",
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "truncate text-[10px] font-semibold",
                  habit.done ? "text-teal-800" : "text-stone-500",
                )}
              >
                {habit.label}
              </span>
              <span
                className={cn(
                  "tnum ms-auto shrink-0 text-[10px] font-extrabold",
                  habit.done ? "text-teal-700" : "text-stone-400",
                )}
              >
                {fmtNum(habit.streak)}
              </span>
            </div>
          ))}
        </div>
      </CardShell>
    </div>
  );
}
