"use client";

/**
 * "Timetable" tab: A/B week toggle, horizontally scrolling day cards
 * (Mon–Fri with localized weekday names), per-slot subject color coding,
 * room + teacher details, a "Today" badge on Wednesday, and one slot flagged
 * with an amber conflict chip — like the app's real conflict detection.
 */

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, TriangleAlert, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { demoTimetable } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { accent, Chip, DATE_LOCALES, Dot } from "../demo-helpers";

/** Demo day indices 0–4 = Monday–Friday (2024-01-01 was a Monday). */
const DAY_COUNT = 5;
const TODAY_IDX = 2;
const CONFLICT = { day: 2, start: "10:45" } as const;

export default function TimetableTab() {
  const { t, locale, fmtNum } = useI18n();

  const slots = useMemo(() => demoTimetable(locale), [locale]);
  const [week, setWeek] = useState<"A" | "B">("A");
  const weekSlots = useMemo(() => slots.filter((s) => s.week === week), [slots, week]);

  const dayNames = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(DATE_LOCALES[locale], { weekday: "short" });
    return Array.from({ length: DAY_COUNT }, (_, i) => fmt.format(new Date(2024, 0, 1 + i)));
  }, [locale]);

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3 pb-4">
      {/* header + week toggle */}
      <header className="flex items-center justify-between gap-2 px-1">
        <h3 className="flex items-center gap-1.5 text-sm font-bold text-stone-900">
          <CalendarDays className="size-4 text-teal-700" aria-hidden="true" />
          {t.demo.timetable.title}
        </h3>
        <div className="flex rounded-full border border-stone-200 bg-white p-0.5 shadow-sm">
          {(["A", "B"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeek(w)}
              aria-pressed={week === w}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors",
                week === w
                  ? "bg-teal-600 text-white shadow-sm"
                  : "text-stone-500 hover:text-teal-700",
              )}
            >
              {w === "A" ? t.demo.timetable.weekA : t.demo.timetable.weekB}
            </button>
          ))}
        </div>
      </header>

      {/* day columns */}
      <div className="flex min-h-0 flex-1 snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: DAY_COUNT }, (_, i) => {
          const daySlots = weekSlots.filter((s) => s.day === i);
          const isToday = i === TODAY_IDX;
          return (
            <motion.section
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05, ease: "easeOut" }}
              className={cn(
                "flex w-[148px] shrink-0 snap-start flex-col rounded-2xl border bg-white p-2 shadow-sm",
                isToday ? "border-teal-300" : "border-stone-200/70",
              )}
              aria-label={dayNames[i]}
            >
              <header className="mb-1.5 flex items-center justify-between gap-1">
                <h4
                  className={cn(
                    "truncate text-[11px] font-bold capitalize",
                    isToday ? "text-teal-800" : "text-stone-700",
                  )}
                >
                  {dayNames[i]}
                </h4>
                {isToday && (
                  <Chip className="bg-teal-600 text-white">{t.demo.timetable.today}</Chip>
                )}
              </header>

              <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {daySlots.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-stone-200 p-2">
                    <span className="text-[9px] font-medium text-stone-300">
                      {t.demo.timetable.noClasses}
                    </span>
                  </div>
                ) : (
                  daySlots.map((slot) => {
                    const a = accent(slot.color);
                    const isConflict =
                      week === "A" &&
                      slot.day === CONFLICT.day &&
                      slot.start === CONFLICT.start;
                    return (
                      <div
                        key={`${slot.day}-${slot.start}-${slot.subject}`}
                        className={cn(
                          "rounded-xl border border-s-[2.5px] border-stone-200/80 bg-white p-2",
                          isConflict
                            ? "border-amber-300 bg-amber-50/60 border-s-amber-400"
                            : a.bar,
                        )}
                      >
                        <div className="flex items-center gap-1">
                          <Dot color={slot.color} className="size-1.5" />
                          <span className={cn("truncate text-[10.5px] font-bold", a.text)}>
                            {slot.subject}
                          </span>
                        </div>
                        <p dir="ltr" className="tnum mt-0.5 text-center text-[9.5px] font-bold text-stone-600">
                          {fmtNum(slot.start)}–{fmtNum(slot.end)}
                        </p>
                        <div className="mt-1 flex flex-col gap-0.5 text-[8.5px] font-medium text-stone-400">
                          <span className="flex items-center gap-1 truncate">
                            <MapPin className="size-2.5 shrink-0" aria-hidden="true" />
                            {slot.room}
                          </span>
                          <span className="flex items-center gap-1 truncate">
                            <User className="size-2.5 shrink-0" aria-hidden="true" />
                            {slot.teacher}
                          </span>
                        </div>
                        {isConflict && (
                          <Chip className="mt-1 border border-amber-300 bg-white text-amber-700">
                            <TriangleAlert className="size-2.5" aria-hidden="true" />
                            {t.demo.timetable.conflict}
                          </Chip>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
