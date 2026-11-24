"use client";

/**
 * DemoSection — wraps the interactive mini-app with a heading and
 * "try this" hint chips.
 */

import { motion } from "framer-motion";
import { CheckSquare, MousePointerClick, RotateCw, Timer } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/landing/section-heading";
import DemoApp from "@/components/demo/demo-app";

export default function DemoSection() {
  const { t } = useI18n();

  const hints = [
    { icon: CheckSquare, label: t.demo.home.tasks },
    { icon: Timer, label: t.demo.tabs.focus },
    { icon: RotateCw, label: t.demo.cards.tapToFlip },
    { icon: MousePointerClick, label: t.demo.hint },
  ];

  return (
    <section id="demo" className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div
        className="pointer-events-none absolute start-1/2 top-24 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={t.nav.demo}
          title={t.demo.title}
          sub={t.demo.sub}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex justify-center"
        >
          <DemoApp />
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {hints.map((h, i) => (
            <motion.span
              key={h.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground shadow-sm"
            >
              <h.icon className="h-3.5 w-3.5 text-primary" aria-hidden />
              {h.label}
            </motion.span>
          ))}
        </div>

        <p className="mt-5 text-center text-xs font-medium text-muted-foreground/80">
          {t.demo.note}
        </p>
      </div>
    </section>
  );
}
