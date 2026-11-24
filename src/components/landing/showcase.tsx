"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { CONCEPT_ORDER, LISTING_META, conceptCopy } from "@/lib/kernel";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/asset";

/**
 * Screenshot showcase: one row per concept, text and image alternating
 * sides. The alternation is flipped in RTL so the visual zig-zag pattern
 * is preserved, and each side slides in from its own edge.
 */
export default function Showcase() {
  const { locale, isRtl, t, fmtNum } = useI18n();

  // Offsets are direction-aware: sliding in "from the start edge" means
  // negative x in LTR and positive x in RTL.
  const startX = isRtl ? 32 : -32;
  const endX = isRtl ? -32 : 32;

  return (
    <section id="screenshots" className="border-y border-border/60 bg-accent/40 pt-16 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.nav.screenshots}
          title={t.sections.screensTitle}
          sub={t.sections.screensSub}
        />

        <div className="mt-14 flex flex-col gap-14 sm:mt-20 sm:gap-20 lg:gap-24">
          {CONCEPT_ORDER.map((id, i) => {
            const copy = conceptCopy(id, locale);
            // In LTR even rows lead with text; in RTL the alternation flips
            // so the page still zig-zags the same way visually.
            const flip = (i % 2 === 0) !== isRtl;
            const textX = flip ? startX : endX;
            const imageX = flip ? endX : startX;

            return (
              <div
                key={id}
                className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1fr_auto] lg:gap-14"
              >
                {/* Text side */}
                <motion.div
                  initial={{ opacity: 0, x: textX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={cn(flip ? "lg:order-1" : "lg:order-2")}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold tabular-nums tracking-widest text-primary/60">
                      {fmtNum(String(i + 1).padStart(2, "0"))}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-primary/15 bg-card px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      {copy.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-5 text-balance text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                    {copy.headline}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {copy.sub}
                  </p>
                  <div className="mt-6 flex items-center gap-2" aria-hidden>
                    <span className="h-px w-10 bg-primary/40" />
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary/70">
                      {LISTING_META[locale].name}
                    </span>
                  </div>
                </motion.div>

                {/* Image side */}
                <motion.div
                  initial={{ opacity: 0, x: imageX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={cn(flip ? "lg:order-2" : "lg:order-1")}
                >
                  <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]">
                    <div
                      aria-hidden
                      className="absolute -inset-8 rounded-full bg-primary/20 blur-3xl"
                    />
                    {/* crop the marketing headline band: keep device + cards */}
                    <div className="relative aspect-[1080/1290] overflow-hidden rounded-[2rem] border shadow-2xl transition-transform duration-500 ease-out hover:scale-[1.02]">
                      <img
                        src={asset(`/screenshots/${locale}/${id}.jpg`)}
                        alt={copy.headline}
                        width={1080}
                        height={1920}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full select-none object-cover object-bottom"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
