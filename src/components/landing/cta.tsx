"use client";

import { motion } from "framer-motion";
import { Apple, Github, Play } from "lucide-react";
import { FEATURES } from "@/lib/kernel";
import { useI18n } from "@/lib/i18n";
import { APP_STORE_URL, GITHUB_REPO_URL, IS_ON_APP_STORE, PLAY_STORE_URL } from "@/lib/store";

/**
 * Closing call-to-action: a deep teal gradient panel with glow orbs,
 * the punchy closing tagline, the live Google Play badge, the App Store
 * badge (coming soon) and the GitHub link.
 */
export default function Cta() {
  const { locale, t } = useI18n();
  const closing = FEATURES.closing[locale].closing;

  return (
    <section id="download" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-[#0F766E] via-[#0D5F58] to-[#042F2E] p-8 text-center sm:p-14"
        >
          {/* film-grain overlay (separate layer so the gradient renders) */}
          <div aria-hidden className="noise-bg pointer-events-none absolute inset-0" />
          {/* Glow orbs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -start-24 size-72 rounded-full bg-teal-300/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -end-28 size-96 rounded-full bg-teal-300/15 blur-3xl"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-100">
              {t.cta.soon}
            </span>

            <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {closing}
            </h2>

            <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-teal-100/85 sm:text-lg">
              {t.cta.sub}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-white/15 bg-stone-950 px-5 py-3 text-white transition-colors hover:bg-stone-900"
              >
                <Play className="size-6 shrink-0 fill-current" aria-hidden />
                <span className="flex flex-col text-start leading-tight">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-200/90">
                    Google Play
                  </span>
                  <span className="text-sm font-bold sm:text-base">{t.cta.google}</span>
                </span>
              </a>

              {IS_ON_APP_STORE ? (
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-white/15 bg-stone-950 px-5 py-3 text-white transition-colors hover:bg-stone-900"
                >
                  <Apple className="size-6 shrink-0" aria-hidden />
                  <span className="flex flex-col text-start leading-tight">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-200/90">
                      App Store
                    </span>
                    <span className="text-sm font-bold sm:text-base">{t.cta.apple}</span>
                  </span>
                </a>
              ) : (
                <div
                  aria-disabled
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-white/15 bg-stone-950/70 px-5 py-3 text-white/85"
                >
                  <Apple className="size-6 shrink-0" aria-hidden />
                  <span className="flex flex-col text-start leading-tight">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-200/90">
                      App Store
                    </span>
                    <span className="text-sm font-bold sm:text-base">{t.cta.apple}</span>
                    <span className="text-[11px] font-medium text-teal-200/80">{t.cta.appleSoon}</span>
                  </span>
                </div>
              )}
            </div>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              <Github className="size-4 shrink-0" aria-hidden />
              {t.cta.watchGithub}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
