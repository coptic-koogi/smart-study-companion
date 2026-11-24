"use client";

/**
 * "Focus" tab — the interactive heart of the demo.
 * Real countdown timer (start/pause/reset) drawn as an SVG progress ring with
 * a pulse halo while running, session-goal picker, live ambient sound mixer
 * (each slider drives a gradient-filled track), tappable distraction log that
 * feeds an "honest" focus score, and a gentle sparkle burst on completion.
 */

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CircleCheckBig,
  CloudRain,
  Coffee,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Timer,
  Trees,
  TriangleAlert,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { demoDistractions, demoSessionGoals, demoSounds } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { CardShell, CardTitle, fmtClock } from "../demo-helpers";

const PRESETS = [
  { focus: 25, brk: 5 },
  { focus: 50, brk: 10 },
  { focus: 60, brk: 15 },
  { focus: 90, brk: 20 },
] as const;

const RING_R = 86;
const RING_C = 2 * Math.PI * RING_R;

const SCORE_R = 20;
const SCORE_C = 2 * Math.PI * SCORE_R;

/** Deterministic sparkle positions (%) — no Math.random, SSR-safe. */
const SPARKLES = [
  { x: 16, y: 44, d: 0, c: "bg-teal-400" },
  { x: 82, y: 36, d: 0.1, c: "bg-amber-300" },
  { x: 28, y: 16, d: 0.18, c: "bg-teal-300" },
  { x: 74, y: 64, d: 0.06, c: "bg-teal-500" },
  { x: 10, y: 70, d: 0.22, c: "bg-amber-400" },
  { x: 89, y: 72, d: 0.14, c: "bg-teal-300" },
  { x: 50, y: 8, d: 0.26, c: "bg-teal-400" },
  { x: 56, y: 86, d: 0.3, c: "bg-amber-300" },
] as const;

export default function FocusTab() {
  const { t, locale, fmtNum, isRtl } = useI18n();

  const [presetIdx, setPresetIdx] = useState(0);
  const preset = PRESETS[presetIdx];
  const [remaining, setRemaining] = useState<number>(PRESETS[0].focus * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const [goalIdx, setGoalIdx] = useState(0);
  const goals = useMemo(() => demoSessionGoals(locale), [locale]);

  const sounds = useMemo(() => demoSounds(locale), [locale]);
  const [vols, setVols] = useState<number[]>(() => sounds.map((s) => s.volume));
  const anySound = vols.some((v) => v > 0);

  const distractions = useMemo(() => demoDistractions(locale), [locale]);
  const [logged, setLogged] = useState<Record<string, number>>({});
  const totalLogged = Object.values(logged).reduce((a, b) => a + b, 0);
  const score = Math.max(40, 78 - totalLogged * 6);

  /* live countdown */
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) {
      // session completion: sync derived state (timer auto-stop)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRunning(false);
       
      setDone(true);
    }
  }, [running, remaining]);

  const choosePreset = (i: number) => {
    setPresetIdx(i);
    setRemaining(PRESETS[i].focus * 60);
    setRunning(false);
    setDone(false);
  };

  const reset = () => {
    setRemaining(preset.focus * 60);
    setRunning(false);
    setDone(false);
  };

  const total = preset.focus * 60;
  const progress = 1 - remaining / total;

  const setVol = (i: number, v: number) =>
    setVols((prev) => prev.map((old, idx) => (idx === i ? v : old)));

  const logDistraction = (key: string) =>
    setLogged((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3 pb-4">
      {/* presets */}
      <CardShell className="p-3">
        <CardTitle
          icon={<Timer className="size-3.5 text-teal-700" aria-hidden="true" />}
          title={t.demo.focus.presets}
        />
        <div className="flex gap-1.5">
          {PRESETS.map((p, i) => (
            <motion.button
              key={p.focus}
              type="button"
              whileTap={{ scale: 0.93 }}
              onClick={() => choosePreset(i)}
              aria-pressed={i === presetIdx}
              className={cn(
                "tnum flex-1 rounded-xl border py-1.5 text-[11px] font-extrabold transition-colors",
                i === presetIdx
                  ? "border-teal-600 bg-teal-600 text-white shadow-sm"
                  : "border-stone-200 bg-white text-stone-500 hover:border-teal-300 hover:text-teal-700",
              )}
            >
              {fmtNum(p.focus)}/{fmtNum(p.brk)}
            </motion.button>
          ))}
        </div>
      </CardShell>

      {/* big timer */}
      <div className="relative mx-auto mt-1 size-[196px]">
        {running && (
          <div
            className="animate-pulse-ring absolute inset-2 rounded-full border-2 border-teal-500/35"
            aria-hidden="true"
          />
        )}
        <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden="true">
          <circle
            cx="100"
            cy="100"
            r={RING_R}
            fill="none"
            strokeWidth="10"
            className="timer-ring-track"
          />
          <circle
            cx="100"
            cy="100"
            r={RING_R}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            stroke="#0f766e"
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <CircleCheckBig className="size-7 text-teal-600" aria-hidden="true" />
              <p className="text-[11px] font-bold leading-snug text-teal-800">
                {t.demo.focus.sessionDone}
              </p>
            </motion.div>
          ) : (
            <>
              <span className="tnum text-5xl font-extrabold leading-none tracking-tight text-stone-900">
                {fmtClock(remaining, fmtNum)}
              </span>
              <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-700/80">
                {t.demo.focus.deep}
              </span>
            </>
          )}
        </div>

        {done &&
          SPARKLES.map((s, i) => (
            <motion.span
              key={i}
              className={cn("absolute size-1.5 rounded-[2px]", s.c)}
              style={{ insetInlineStart: `${s.x}%`, top: `${s.y}%` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 0.8], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.5,
                delay: s.d,
                repeat: Infinity,
                repeatDelay: 0.7,
                ease: "easeOut",
              }}
              aria-hidden="true"
            />
          ))}
      </div>

      {/* controls */}
      <div className="flex items-center justify-center gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => (done ? reset() : setRunning((r) => !r))}
          className="flex items-center gap-1.5 rounded-full bg-teal-700 px-6 py-2 text-xs font-bold text-white shadow-md shadow-teal-700/25 transition-colors hover:bg-teal-800"
        >
          {done ? (
            <RotateCcw className="size-3.5" aria-hidden="true" />
          ) : running ? (
            <Pause className="size-3.5" aria-hidden="true" />
          ) : (
            <Play className="size-3.5" aria-hidden="true" />
          )}
          {done
            ? t.demo.focus.reset
            : running
              ? t.demo.focus.pause
              : t.demo.focus.start}
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={reset}
          className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-700"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          {t.demo.focus.reset}
        </motion.button>
      </div>

      {/* session goal */}
      <CardShell className="p-3">
        <CardTitle
          icon={<Target className="size-3.5 text-teal-700" aria-hidden="true" />}
          title={t.demo.focus.sessionGoal}
        />
        <div className="flex flex-wrap gap-1.5">
          {goals.map((goal, i) => (
            <motion.button
              key={goal}
              type="button"
              whileTap={{ scale: 0.93 }}
              onClick={() => setGoalIdx(i)}
              aria-pressed={i === goalIdx}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors",
                i === goalIdx
                  ? "border-teal-600 bg-teal-50 text-teal-800"
                  : "border-stone-200 bg-white text-stone-500 hover:border-teal-300",
              )}
            >
              {goal}
            </motion.button>
          ))}
        </div>
      </CardShell>

      {/* ambient sounds */}
      <CardShell className="p-3">
        <CardTitle
          icon={<CloudRain className="size-3.5 text-teal-700" aria-hidden="true" />}
          title={t.demo.focus.ambient}
          end={
            <span className="flex items-center gap-2">
              {anySound && (
                <motion.span
                  className="flex h-3 items-end gap-[3px]"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] rounded-full bg-teal-600/80"
                      animate={{ height: ["25%", "100%", "45%", "85%", "30%"] }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.12,
                      }}
                    />
                  ))}
                </motion.span>
              )}
              <span className="text-[9px] font-medium text-stone-400">
                {t.demo.focus.mixHint}
              </span>
            </span>
          }
        />
        <ul className="space-y-2">
          {sounds.map((sound, i) => {
            const Icon =
              sound.icon === "rain"
                ? CloudRain
                : sound.icon === "forest"
                  ? Trees
                  : sound.icon === "fire"
                    ? Flame
                    : Coffee;
            const vol = vols[i] ?? 0;
            return (
              <li key={sound.id} className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors",
                    vol > 0 ? "bg-teal-600 text-white" : "bg-stone-100 text-stone-400",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-baseline justify-between gap-2">
                    <span className="truncate text-[10.5px] font-semibold text-stone-700">
                      {sound.label}
                    </span>
                    <span className="tnum shrink-0 text-[9px] font-bold text-stone-400">
                      {fmtNum(vol)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={vol}
                    onChange={(e) => setVol(i, Number(e.target.value))}
                    aria-label={sound.label}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-teal-700 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-teal-700 [&::-webkit-slider-thumb]:shadow"
                    style={{
                      background: `linear-gradient(to ${isRtl ? "left" : "right"}, #0f766e ${vol}%, #e7e5e4 ${vol}%)`,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </CardShell>

      {/* distraction log */}
      <CardShell className="p-3">
        <CardTitle
          icon={<TriangleAlert className="size-3.5 text-amber-500" aria-hidden="true" />}
          title={t.demo.focus.distractionLog}
          end={
            <span className="tnum rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-700">
              {fmtNum(totalLogged)}
            </span>
          }
        />
        <div className="flex flex-wrap gap-1.5">
          {distractions.map((d) => {
            const count = logged[d.key] ?? 0;
            return (
              <motion.button
                key={d.key}
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => logDistraction(d.key)}
                className={cn(
                  "flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors",
                  count > 0
                    ? "border-amber-300 bg-amber-50 text-amber-700"
                    : "border-stone-200 bg-white text-stone-500 hover:border-amber-300 hover:text-amber-600",
                )}
              >
                {count > 0 && <Zap className="size-3 text-amber-500" aria-hidden="true" />}
                {d.label}
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 1.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="tnum rounded-full bg-amber-400/90 px-1 text-[8.5px] font-extrabold leading-4 text-white"
                  >
                    {fmtNum(count)}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </CardShell>

      {/* focus score */}
      <CardShell className="p-3">
        <div className="flex items-center gap-3">
          <div className="relative size-11 shrink-0">
            <svg viewBox="0 0 44 44" className="size-full -rotate-90" aria-hidden="true">
              <circle
                cx="22"
                cy="22"
                r={SCORE_R}
                fill="none"
                strokeWidth="4.5"
                className="timer-ring-track"
              />
              <motion.circle
                cx="22"
                cy="22"
                r={SCORE_R}
                fill="none"
                strokeWidth="4.5"
                strokeLinecap="round"
                stroke="#0f766e"
                strokeDasharray={SCORE_C}
                initial={{ strokeDashoffset: SCORE_C }}
                animate={{ strokeDashoffset: SCORE_C * (1 - score / 100) }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="tnum text-[11px] font-extrabold text-teal-800">
                {fmtNum(score)}
              </span>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[11px] font-bold text-stone-800">
              <Sparkles className="size-3 text-amber-500" aria-hidden="true" />
              {t.demo.focus.focusScore}
              <span className="tnum text-teal-700">{fmtNum(score)}/100</span>
            </p>
            <p className="mt-0.5 text-[9px] font-medium text-stone-400">
              {t.demo.focus.honest}
            </p>
          </div>
        </div>
      </CardShell>
    </div>
  );
}
