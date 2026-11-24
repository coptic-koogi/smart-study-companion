"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  CalendarCheck2,
  Check,
  Languages,
  LineChart,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Timer,
  UserX,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { CHIP_IDS, FEATURES, LISTING_META, chipLabel } from "@/lib/kernel";
import { useI18n } from "@/lib/i18n";

const PILLAR_ICONS: LucideIcon[] = [
  CalendarCheck2,
  Timer,
  BrainCircuit,
  LineChart,
  ShieldCheck,
];

const CHIP_ICONS: LucideIcon[] = [WifiOff, UserX, Languages, Repeat2];

export default function Features() {
  const { locale, t } = useI18n();
  const pillars = FEATURES.pillars[locale];
  const appName = LISTING_META[locale].name;

  return (
    <section id="features" className="pt-16 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.nav.features}
          title={t.sections.featuresTitle}
          sub={t.sections.featuresSub}
        />

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i] ?? ShieldCheck;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="flex flex-col rounded-3xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                  <Icon className="size-6" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-bold">{pillar.title}</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span className="text-sm leading-relaxed text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}

          {/* Sixth cell: brand panel with the core promise chips */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: pillars.length * 0.06, ease: "easeOut" }}
            className="relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-[#0F766E] to-[#134E4A] p-6 text-white shadow-xl sm:p-7"
          >
            <div aria-hidden className="noise-bg pointer-events-none absolute inset-0" />
            <div
              aria-hidden
              className="pointer-events-none absolute -end-20 -top-24 size-64 rounded-full bg-teal-300/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -start-16 size-56 rounded-full bg-amber-400/10 blur-3xl"
            />

            <div className="relative flex h-full flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                  <Sparkles className="size-5 text-teal-100" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">{appName}</h3>
              </div>

              <div className="flex flex-1 flex-wrap content-start gap-2.5">
                {CHIP_IDS.map((chip, j) => {
                  const ChipIcon = CHIP_ICONS[j] ?? WifiOff;
                  return (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-medium text-teal-50 backdrop-blur"
                    >
                      <ChipIcon className="size-4 shrink-0 text-teal-200" aria-hidden />
                      {chipLabel(chip, locale)}
                    </span>
                  );
                })}
              </div>

              <p className="border-t border-white/10 pt-4 text-sm text-teal-100/85">{t.hero.free}</p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
