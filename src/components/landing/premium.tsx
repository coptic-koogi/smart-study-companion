"use client";

import { motion } from "framer-motion";
import { Check, CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { FEATURES } from "@/lib/kernel";
import { useI18n } from "@/lib/i18n";
import { PLAY_STORE_URL } from "@/lib/store";

/**
 * Honest pricing: free essentials card vs. the gradient premium card
 * with the floating "most popular" badge. Both CTAs send the visitor to
 * the live Google Play listing, where premium can be unlocked in-app.
 */
export default function PremiumSection() {
  const { locale, t, fmtNum } = useI18n();

  return (
    <section id="premium" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.nav.premium}
          title={t.sections.premiumTitle}
          sub={t.sections.premiumSub}
        />

        <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-6 sm:mt-16 lg:grid-cols-2 lg:gap-8">
          {/* Free */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col rounded-3xl border bg-card p-7 sm:p-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">{t.premium.free}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.premium.freeTag}</p>
              </div>
              <span className="tnum shrink-0 rounded-full bg-muted px-3.5 py-1.5 text-lg font-extrabold text-foreground" aria-label="0">
                {fmtNum("0")}
              </span>
            </div>

            <ul className="mt-7 flex flex-1 flex-col gap-3.5">
              {t.premium.freeList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              variant="outline"
              className="mt-8 h-11 w-full rounded-xl border-primary/30 font-semibold text-primary"
            >
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                <Download className="size-4" aria-hidden />
                {t.cta.google}
              </a>
            </Button>
          </motion.article>

          {/* Premium */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="relative flex flex-col rounded-3xl border border-primary bg-linear-to-br from-[#0F766E] to-[#0B4F49] p-7 text-white shadow-2xl sm:p-8 lg:scale-[1.02]"
          >
            <div className="absolute -top-3.5 start-0 end-0 z-10 flex justify-center">
              <span className="rounded-full bg-amber-500 px-3.5 py-1 text-xs font-bold text-stone-950 shadow-lg shadow-black/20">
                {t.premium.popular}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-white">{t.premium.prem}</h3>
                <p className="mt-1 text-sm text-teal-100/80">{t.premium.premTag}</p>
              </div>
              <span className="shrink-0 rounded-full bg-amber-400 px-3.5 py-1.5 text-lg font-extrabold text-stone-950 shadow-lg shadow-black/20" aria-hidden>
                ∞
              </span>
            </div>

            <ul className="mt-7 flex flex-1 flex-col gap-3.5">
              {t.premium.premList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden />
                  <span className="text-sm leading-relaxed text-teal-50/90">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-5 text-xs text-teal-100/80">{t.premium.priceNote}</p>

            <Button
              asChild
              className="mt-5 h-11 w-full rounded-xl bg-white font-semibold text-teal-950 hover:bg-teal-50"
            >
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                <Download className="size-4" aria-hidden />
                {t.cta.google}
              </a>
            </Button>
          </motion.article>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-10 max-w-2xl text-balance text-center text-sm leading-relaxed text-muted-foreground"
        >
          {FEATURES.closing[locale].premium}
        </motion.p>
      </div>
    </section>
  );
}
