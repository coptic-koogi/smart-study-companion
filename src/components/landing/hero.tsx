"use client";

/**
 * Hero — headline (from the real marketing kernel), CTAs, trust chips, and
 * the localized premium store visual with floating glass stat cards.
 * Also exports StatsStrip (the six honest-numbers band).
 */

import { motion } from "framer-motion";
import {
  Award,
  Flame,
  Languages,
  PlayCircle,
  Repeat2,
  Sparkles,
  UserX,
  WifiOff,
  Download,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CHIP_IDS, chipLabel, conceptCopy } from "@/lib/kernel";
import { asset } from "@/lib/asset";
import { PLAY_STORE_URL } from "@/lib/store";

const CHIP_ICONS = {
  offline: WifiOff,
  no_account: UserX,
  eight_langs: Languages,
  sm2: Repeat2,
} as const;

export default function Hero() {
  const { locale, t, fmtNum } = useI18n();
  const hero = conceptCopy("hero", locale);
  const focusShot = conceptCopy("focus", locale);

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      {/* backdrop */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 start-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-24">
        {/* Copy */}
        <div className="text-center lg:text-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground">
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#demo"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:brightness-110 active:scale-95 sm:w-auto"
            >
              <PlayCircle className="h-5 w-5" aria-hidden />
              {t.hero.tryDemo}
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-[15px] font-bold text-foreground shadow-sm transition-all hover:border-primary/40 hover:text-primary active:scale-95 sm:w-auto"
            >
              <Download className="h-5 w-5" aria-hidden />
              {t.hero.getApp}
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34 }}
            className="mt-3.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-primary lg:justify-start"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {t.hero.free}
          </motion.p>

          {/* trust chips */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            aria-label="Highlights"
          >
            {CHIP_IDS.map((id) => {
              const Icon = CHIP_ICONS[id];
              return (
                <li
                  key={id}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                  {chipLabel(id, locale)}
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
        >
          <div
            className="absolute inset-x-6 bottom-6 top-16 rounded-[3rem] bg-primary/25 blur-3xl"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 shadow-2xl shadow-primary/20 animate-floaty-slow">
            <img
              src={asset(`/screenshots/${locale}/focus.jpg`)}
              alt={focusShot.headline}
              width={540}
              height={960}
              className="h-auto w-full select-none"
              draggable={false}
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10"
              aria-hidden
            />
          </div>

          {/* mini stat cards under the phone */}
          <div className="relative mt-5 grid grid-cols-3 gap-2.5">
            <div className="glass flex flex-col items-center gap-1 rounded-2xl p-3">
              <span className="tnum text-lg font-extrabold leading-none text-foreground">
                {fmtNum(78)}
                <span className="text-xs font-semibold text-muted-foreground">/100</span>
              </span>
              <span className="text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-muted-foreground">
                {t.demo.focus.focusScore}
              </span>
            </div>
            <div className="glass flex flex-col items-center gap-1 rounded-2xl p-3">
              <span className="flex items-center gap-1 text-lg font-extrabold leading-none text-foreground">
                <Flame className="h-4 w-4 text-amber-500" aria-hidden />
                <span className="tnum">{fmtNum(12)}</span>
              </span>
              <span className="text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-muted-foreground">
                {t.demo.home.streak}
              </span>
            </div>
            <div className="glass flex flex-col items-center gap-1 rounded-2xl p-3">
              <span className="flex items-center gap-1 text-lg font-extrabold leading-none text-foreground">
                <Award className="h-4 w-4 text-primary" aria-hidden />
                <span className="tnum">{fmtNum(12)}</span>
              </span>
              <span className="text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-muted-foreground">
                {t.stats[3].label}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function StatsStrip() {
  const { t, fmtNum } = useI18n();
  return (
    <section aria-label="App facts" className="border-y border-border/70 bg-accent/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:grid-cols-6 lg:py-14">
        {t.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="flex flex-col items-center gap-1.5 text-center"
          >
            <span className="tnum text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
              {s.value.match(/^[0-9]+%?$/) ? fmtNum(s.value.replace("%", "")) + (s.value.includes("%") ? "%" : "") : s.value}
            </span>
            <span className="flex min-h-[2.4em] max-w-[140px] items-center text-[11px] font-semibold leading-snug text-muted-foreground">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
