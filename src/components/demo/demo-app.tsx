"use client";

/**
 * DemoApp — the self-contained interactive mini-app for the landing page.
 *
 * Renders the phone device (PhoneFrame) with a scrolling content area and a
 * 5-tab bottom navigation bar (Today / Focus / Cards / Timetable / Grades).
 * Tab content cross-fades/slides with framer-motion (direction-aware for
 * RTL); the active tab gets a soft teal pill that glides between items via a
 * shared layout animation. The Focus tab stays mounted (just hidden) so its
 * timer keeps counting down while you browse the other tabs — like the real
 * app. Embed anywhere: <DemoApp />.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./phone-frame";
import HomeTab from "./tabs/home-tab";
import FocusTab from "./tabs/focus-tab";
import CardsTab from "./tabs/cards-tab";
import TimetableTab from "./tabs/timetable-tab";
import GradesTab from "./tabs/grades-tab";

type TabId = "home" | "focus" | "cards" | "timetable" | "grades";

export default function DemoApp() {
  const { t, isRtl } = useI18n();
  const [tab, setTab] = useState<TabId>("home");

  const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
    { id: "home", label: t.demo.tabs.home, icon: LayoutDashboard },
    { id: "focus", label: t.demo.tabs.focus, icon: Timer },
    { id: "cards", label: t.demo.tabs.cards, icon: Layers },
    { id: "timetable", label: t.demo.tabs.timetable, icon: CalendarDays },
    { id: "grades", label: t.demo.tabs.grades, icon: GraduationCap },
  ];

  const enterX = isRtl ? -18 : 18;
  const exitX = isRtl ? 18 : -18;

  return (
    <PhoneFrame>
      <div className="flex min-h-0 flex-1 flex-col">
        {/* scrollable screen content */}
        <main
          aria-label={t.demo.hint}
          className="relative flex min-h-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Focus stays mounted so the timer keeps running across tab switches */}
          <motion.div
            initial={false}
            animate={
              tab === "focus" ? { opacity: 1, x: 0 } : { opacity: 0, x: exitX }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={cn("min-h-full flex-col", tab === "focus" ? "flex" : "hidden")}
          >
            <FocusTab />
          </motion.div>

          <AnimatePresence mode="popLayout" initial={false}>
            {tab !== "focus" && (
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: enterX }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: exitX }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex min-h-full flex-col"
              >
                {tab === "home" && <HomeTab />}
                {tab === "cards" && <CardsTab />}
                {tab === "timetable" && <TimetableTab />}
                {tab === "grades" && <GradesTab />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* bottom tab bar */}
        <nav
          aria-label={t.demo.hint}
          className="shrink-0 border-t border-stone-200/80 bg-white/95 pt-1 backdrop-blur"
        >
          <div className="grid grid-cols-5 gap-1 px-2">
            {tabs.map((item) => {
              const active = item.id === tab;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className="group relative flex flex-col items-center gap-0.5 rounded-2xl py-1.5 outline-none transition-transform duration-150 active:scale-90"
                >
                  {active && (
                    <motion.span
                      layoutId="demo-tab-pill"
                      className="absolute inset-y-0.5 start-1 end-1 rounded-xl bg-teal-600/10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={cn(
                      "relative size-[18px] transition-colors",
                      active
                        ? "text-teal-700"
                        : "text-stone-400 group-hover:text-stone-500",
                    )}
                    strokeWidth={active ? 2.4 : 2}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "relative max-w-full truncate text-[9px] leading-none transition-colors",
                      active ? "font-bold text-teal-800" : "font-medium text-stone-400",
                    )}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* home indicator */}
          <div className="flex justify-center pb-1.5 pt-1">
            <div
              className="h-1 w-24 rounded-full bg-stone-900/25"
              aria-hidden="true"
            />
          </div>
        </nav>
      </div>
    </PhoneFrame>
  );
}
