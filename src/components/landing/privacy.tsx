"use client";

import { motion } from "framer-motion";
import {
  Download,
  FileArchive,
  HardDrive,
  Lock,
  ShieldCheck,
  UserX,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { LISTING_META, chipLabel } from "@/lib/kernel";
import { useI18n } from "@/lib/i18n";

const BULLET_ICONS: LucideIcon[] = [WifiOff, UserX, HardDrive, Download];
const VAULT_CHIPS = ["offline", "no_account"] as const;

/**
 * Bold contrast band: deep teal panel (same in light and dark themes)
 * with the privacy pitch on the start side and a stylized single-file
 * backup "data vault" on the end side.
 */
export default function PrivacySection() {
  const { locale, t, fmtNum } = useI18n();
  const meta = LISTING_META[locale];

  // Gradient accent on the last two words of the title (kept plain when
  // the title is a single run, e.g. Japanese).
  const words = t.sections.privacyTitle.split(" ");
  const gradientTail = words.length >= 4 ? words.slice(-2).join(" ") : null;
  const titleHead = gradientTail ? words.slice(0, -2).join(" ") : t.sections.privacyTitle;

  return (
    <section id="privacy" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2.5rem] bg-[#042F2E] px-6 py-20 text-teal-50 sm:px-10 sm:py-24 lg:px-14"
        >
          {/* Texture + glow overlays */}
          <div aria-hidden className="noise-bg pointer-events-none absolute inset-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -end-24 size-[30rem] rounded-full bg-teal-400/20 blur-[100px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-48 -start-24 size-[26rem] rounded-full bg-teal-400/10 blur-[100px]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            {/* Pitch */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
                <ShieldCheck className="size-3.5 shrink-0" aria-hidden />
                {meta.subtitle}
              </span>
              <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {titleHead}
                {gradientTail ? (
                  <>
                    {" "}
                    <span className="bg-linear-to-r from-teal-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
                      {gradientTail}
                    </span>
                  </>
                ) : null}
              </h2>
              <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-teal-100/80 sm:text-lg">
                {t.sections.privacySub}
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {t.privacy.bullets.map((bullet, i) => {
                  const Icon = BULLET_ICONS[i] ?? ShieldCheck;
                  return (
                    <motion.div
                      key={bullet}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.45, delay: 0.15 + i * 0.06, ease: "easeOut" }}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                    >
                      <Icon className="mt-0.5 size-5 shrink-0 text-teal-300" aria-hidden />
                      <span className="text-sm leading-relaxed text-teal-50/90">{bullet}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Data vault visual */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-sm lg:max-w-md"
            >
              <div
                aria-hidden
                className="absolute -inset-8 rounded-[2.5rem] bg-teal-400/15 blur-3xl"
              />
              <div className="relative animate-floaty-slow rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
                <div
                  className="absolute -top-3.5 end-6 flex size-10 items-center justify-center rounded-full border border-amber-300/40 bg-[#042F2E] text-amber-300 shadow-lg shadow-black/20"
                  title={t.sections.privacyTitle}
                >
                  <Lock className="size-4" aria-hidden />
                  <span className="sr-only">{t.sections.privacyTitle}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-linear-to-br from-teal-400/25 to-teal-600/10 text-teal-200">
                    <FileArchive className="size-7" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-bold text-white sm:text-lg" title={`smart-study.ssc`}>
                      smart-study.ssc
                    </p>
                    <p className="mt-0.5 text-xs text-teal-200/70">{meta.name} · {fmtNum("2.4")} MB</p>
                  </div>
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-teal-100 transition-colors hover:bg-white/15"
                    title={t.privacy.bullets[3]}
                  >
                    <Download className="size-5" aria-hidden />
                    <span className="sr-only">{t.privacy.bullets[3]}</span>
                  </span>
                </div>

                <div aria-hidden className="mt-6">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-linear-to-r from-teal-300 to-teal-400" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                  {VAULT_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-teal-100/85"
                    >
                      {chipLabel(chip, locale)}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
