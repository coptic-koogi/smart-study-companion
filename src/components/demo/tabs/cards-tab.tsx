"use client";

/**
 * "Cards" tab: deck picker (3 real demo decks), a 3D flip card using the
 * page's flip-scene/flip-inner/flip-face CSS, and an SM-2 style rating row
 * (Again / Hard / Good / Easy with next-interval previews). Rating advances
 * to the next card with a slide transition; finishing the deck shows a
 * completion state with the mastered count and a restart button.
 */

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, Repeat, RotateCcw, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { demoDecks } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { accent, Bar, Chip, Dot } from "../demo-helpers";

export default function CardsTab() {
  const { t, locale, fmtNum, isRtl } = useI18n();

  const decks = useMemo(() => demoDecks(locale), [locale]);
  const [deckId, setDeckId] = useState("vocab");
  const deck = decks.find((d) => d.id === deckId) ?? decks[0];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [mastered, setMastered] = useState(0);

  const total = deck.cards.length;
  const finished = index >= total;

  const switchDeck = (id: string) => {
    setDeckId(id);
    setIndex(0);
    setFlipped(false);
    setReviewed(0);
    setMastered(0);
  };

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setReviewed(0);
    setMastered(0);
  };

  /** SM-2-ish advance: "good" and "easy" count as mastered. */
  const rate = (countsAsMastered: boolean) => {
    setReviewed((r) => r + 1);
    if (countsAsMastered) setMastered((m) => m + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  const ratings = [
    {
      id: "again",
      label: t.demo.cards.again,
      interval: `1 ${t.common.min}`,
      good: false,
      cls: "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100",
    },
    {
      id: "hard",
      label: t.demo.cards.hard,
      interval: `6 ${t.common.min}`,
      good: false,
      cls: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
    },
    {
      id: "good",
      label: t.demo.cards.good,
      interval: `1 ${t.common.dayShort}`,
      good: true,
      cls: "border-teal-600 bg-teal-600 text-white shadow-sm hover:bg-teal-700",
    },
    {
      id: "easy",
      label: t.demo.cards.easy,
      interval: `4 ${t.common.dayShort}`,
      good: true,
      cls: "border-green-200 bg-green-50 text-green-700 hover:bg-green-100",
    },
  ] as const;

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3 pb-4">
      {/* deck picker */}
      <div className="grid grid-cols-3 gap-1.5">
        {decks.map((d) => {
          const a = accent(d.accent);
          const active = d.id === deck.id;
          return (
            <motion.button
              key={d.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => switchDeck(d.id)}
              aria-pressed={active}
              className={cn(
                "rounded-xl border p-2 text-start transition-colors",
                active
                  ? cn("border-transparent ring-2", a.soft, a.ring)
                  : "border-stone-200 bg-white hover:border-stone-300",
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <Dot color={d.accent} className="size-2" />
                <span className="tnum flex items-center gap-0.5 text-[9px] font-bold text-stone-400">
                  <Layers className="size-2.5" aria-hidden="true" />
                  {fmtNum(d.cards.length)}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1 truncate text-start text-[10px] font-bold",
                  active ? a.text : "text-stone-600",
                )}
              >
                {d.name}
              </p>
              <p className="truncate text-start text-[8px] text-stone-400" title={d.desc}>
                {d.desc}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* progress */}
      <div className="flex items-center gap-2">
        <span className="tnum shrink-0 text-[10px] font-bold text-stone-600">
          {t.demo.cards.card} {fmtNum(Math.min(index + 1, total))} {t.demo.cards.of}{" "}
          {fmtNum(total)}
        </span>
        <Bar value={(reviewed / total) * 100} className="h-1 flex-1" />
        <span className="tnum shrink-0 text-[9px] font-semibold text-stone-400">
          {fmtNum(reviewed)} {t.demo.cards.reviewed}
        </span>
      </div>

      {/* flip scene */}
      <div className="flip-scene relative h-44">
        <AnimatePresence mode="wait" initial={false}>
          {!finished ? (
            <motion.div
              key={`${deck.id}-${index}`}
              initial={{ opacity: 0, x: isRtl ? -48 : 48, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: isRtl ? 48 : -48, scale: 0.96 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-label={t.demo.cards.tapToFlip}
                className={cn("flip-inner relative block h-full w-full text-start", flipped && "flipped")}
              >
                {/* front */}
                <div className="flip-face absolute inset-0 flex flex-col rounded-2xl border border-stone-200/80 bg-white p-3.5 shadow-sm">
                  <Chip className={cn("self-start", accent(deck.accent).soft, accent(deck.accent).softText)}>
                    {deck.name}
                  </Chip>
                  <div className="flex flex-1 items-center justify-center px-2 text-center">
                    <p
                      dir="auto"
                      className="line-clamp-3 text-xl font-extrabold leading-snug text-stone-900"
                    >
                      {deck.cards[index].front}
                    </p>
                  </div>
                  <span className="tnum self-center text-[8.5px] font-semibold tracking-widest text-stone-300">
                    SSC
                  </span>
                </div>
                {/* back */}
                <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl bg-linear-to-br from-teal-700 to-teal-800 p-4 text-center text-white shadow-md">
                  <p dir="auto" className="text-[15px] font-bold leading-snug">
                    {deck.cards[index].back}
                  </p>
                  <Repeat className="size-3.5 text-teal-200/70" aria-hidden="true" />
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="deck-complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-center"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-md">
                <Trophy className="size-6" aria-hidden="true" />
              </span>
              <p className="text-sm font-extrabold text-teal-900">
                {fmtNum(mastered)}/{fmtNum(total)} {t.demo.cards.master}
              </p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={restart}
                className="mt-1 flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-[11px] font-bold text-white shadow-sm transition-colors hover:bg-teal-800"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {t.demo.focus.reset}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* flip hint */}
      <p className="flex items-center justify-center gap-1 text-[9.5px] font-medium text-stone-400">
        <Repeat className="size-3" aria-hidden="true" />
        {t.demo.cards.tapToFlip}
      </p>

      {/* SM-2 ratings */}
      <div
        className={cn(
          "grid grid-cols-4 gap-1.5 transition-opacity duration-300",
          flipped && !finished ? "opacity-100" : "pointer-events-none opacity-40",
        )}
        aria-disabled={!flipped || finished}
      >
        {ratings.map((r) => (
          <motion.button
            key={r.id}
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={!flipped || finished}
            onClick={() => rate(r.good)}
            className={cn("rounded-xl border py-1.5 text-center transition-colors", r.cls)}
          >
            <span className="block text-[10.5px] font-extrabold leading-tight">{r.label}</span>
            <span className="tnum block text-[8.5px] font-semibold opacity-75">
              {r.interval}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
