"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "start";
};

/**
 * Shared marketing heading atom: soft eyebrow pill, big balanced title,
 * optional muted subline. Fades up once when scrolled into view.
 */
export function SectionHeading({ eyebrow, title, sub, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-start",
      )}
    >
      <span className="inline-flex items-center rounded-full border border-primary/15 bg-accent px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </span>
      <h2 className="max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub ? (
        <p className="max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
          {sub}
        </p>
      ) : null}
    </motion.div>
  );
}
