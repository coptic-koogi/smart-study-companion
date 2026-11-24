"use client";

/**
 * Shared bits for the interactive phone demo:
 * - subject/accent color maps (static Tailwind classes so they always compile)
 * - tiny hand-crafted UI atoms (kept JSX-free via createElement so this stays a .ts module)
 * - locale-aware formatters (dates, clock)
 *
 * Everything inside the phone screen uses explicit light colors (bg-white, stone
 * text, teal accents) so the screen looks identical under the page's light and
 * dark themes, and all spacing utilities are logical (ms/me/ps/pe/start/end)
 * so Arabic RTL mirrors perfectly.
 */

import { createElement, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Accent color system (no blue/indigo anywhere)                       */
/* ------------------------------------------------------------------ */

export type AccentName =
  | "teal"
  | "amber"
  | "rose"
  | "green"
  | "stone"
  | "orange"
  | "fuchsia";

export type AccentClasses = {
  /** solid dot / fill */
  dot: string;
  /** strong text color */
  text: string;
  /** soft tinted background */
  soft: string;
  /** text that sits on the soft background */
  softText: string;
  /** soft border */
  border: string;
  /** solid background with white text */
  solid: string;
  /** thicker inline-start edge (border-s-2) */
  bar: string;
  /** focus ring color */
  ring: string;
};

export const ACCENTS: Record<AccentName, AccentClasses> = {
  teal: {
    dot: "bg-teal-600",
    text: "text-teal-700",
    soft: "bg-teal-50",
    softText: "text-teal-700",
    border: "border-teal-200",
    solid: "bg-teal-600 text-white",
    bar: "border-s-teal-500",
    ring: "ring-teal-600/60",
  },
  amber: {
    dot: "bg-amber-500",
    text: "text-amber-700",
    soft: "bg-amber-50",
    softText: "text-amber-700",
    border: "border-amber-200",
    solid: "bg-amber-500 text-white",
    bar: "border-s-amber-500",
    ring: "ring-amber-500/60",
  },
  rose: {
    dot: "bg-rose-500",
    text: "text-rose-600",
    soft: "bg-rose-50",
    softText: "text-rose-600",
    border: "border-rose-200",
    solid: "bg-rose-500 text-white",
    bar: "border-s-rose-500",
    ring: "ring-rose-500/60",
  },
  green: {
    dot: "bg-green-600",
    text: "text-green-700",
    soft: "bg-green-50",
    softText: "text-green-700",
    border: "border-green-200",
    solid: "bg-green-600 text-white",
    bar: "border-s-green-500",
    ring: "ring-green-600/60",
  },
  stone: {
    dot: "bg-stone-400",
    text: "text-stone-600",
    soft: "bg-stone-100",
    softText: "text-stone-600",
    border: "border-stone-200",
    solid: "bg-stone-500 text-white",
    bar: "border-s-stone-400",
    ring: "ring-stone-400/60",
  },
  orange: {
    dot: "bg-orange-500",
    text: "text-orange-700",
    soft: "bg-orange-50",
    softText: "text-orange-700",
    border: "border-orange-200",
    solid: "bg-orange-500 text-white",
    bar: "border-s-orange-500",
    ring: "ring-orange-500/60",
  },
  fuchsia: {
    dot: "bg-fuchsia-500",
    text: "text-fuchsia-600",
    soft: "bg-fuchsia-50",
    softText: "text-fuchsia-600",
    border: "border-fuchsia-200",
    solid: "bg-fuchsia-500 text-white",
    bar: "border-s-fuchsia-500",
    ring: "ring-fuchsia-500/60",
  },
};

/** Resolve accent classes by color name (data-driven colors), stone fallback. */
export function accent(name: string): AccentClasses {
  return ACCENTS[name as AccentName] ?? ACCENTS.stone;
}

/** Canonical accent per subject key used across the demo datasets. */
const SUBJECT_ACCENT: Record<string, AccentName> = {
  "subject.math.name": "teal",
  "subject.physics.name": "amber",
  "subject.chemistry.name": "rose",
  "subject.biology.name": "green",
  "subject.english.name": "orange",
  "subject.native.name": "orange",
  "subject.cs.name": "fuchsia",
  "subject.history.name": "stone",
};

export function subjectAccentName(subjectKey: string): AccentName {
  return SUBJECT_ACCENT[subjectKey] ?? "stone";
}

export function subjectAccent(subjectKey: string): AccentClasses {
  return accent(subjectAccentName(subjectKey));
}

/** Accent per "today's plan" block kind (home tab timeline). */
const KIND_ACCENT: Record<string, AccentName> = {
  review: "teal",
  drill: "amber",
  paper: "rose",
  break: "stone",
  cards: "fuchsia",
  reading: "green",
};

export function kindAccent(kind: string): AccentClasses {
  return accent(KIND_ACCENT[kind] ?? "stone");
}

/* ------------------------------------------------------------------ */
/* Locale helpers                                                      */
/* ------------------------------------------------------------------ */

/** Full Intl locale per supported app language. */
export const DATE_LOCALES: Record<Locale, string> = {
  ar: "ar",
  de: "de-DE",
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  id: "id-ID",
  ja: "ja-JP",
  tr: "tr-TR",
};

/** "mm:ss" clock with localized digits (Eastern Arabic numerals in Arabic). */
export function fmtClock(
  totalSeconds: number,
  fmtNum: (n: number | string) => string,
): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return fmtNum(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
}

/* ------------------------------------------------------------------ */
/* Tiny UI atoms (createElement keeps this file a valid .ts module)    */
/* ------------------------------------------------------------------ */

/** Small round subject/status dot. */
export function Dot({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  return createElement("span", {
    className: cn("inline-block shrink-0 rounded-full", accent(color).dot, className),
    "aria-hidden": true,
  });
}

/** Thin rounded progress bar with animated fill. */
export function Bar({
  value,
  className,
  barClassName,
}: {
  /** 0..100 */
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const v = Math.min(100, Math.max(0, value));
  return createElement(
    "div",
    {
      className: cn("h-1.5 w-full overflow-hidden rounded-full bg-stone-200/80", className),
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(v),
    },
    createElement("div", {
      className: cn("h-full rounded-full bg-teal-600 transition-all duration-500", barClassName),
      style: { width: `${v}%` },
    }),
  );
}

/** Pill chip used for tags, subjects, badges. */
export function Chip({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return createElement(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none",
        className,
      ),
    },
    children,
  );
}

/** The standard white card used across all demo tabs. */
export function CardShell({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return createElement(
    "section",
    {
      className: cn(
        "rounded-2xl border border-stone-200/70 bg-white p-3.5 shadow-sm",
        className,
      ),
    },
    children,
  );
}

/** Card header: small icon + bold title + optional end slot. */
export function CardTitle({
  icon,
  title,
  end,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  end?: ReactNode;
  className?: string;
}) {
  return createElement(
    "div",
    { className: cn("mb-2 flex items-center gap-1.5", className) },
    icon ?? null,
    createElement(
      "h3",
      { className: "text-xs font-bold text-stone-800" },
      title,
    ),
    end ? createElement("div", { className: "ms-auto" }, end) : null,
  );
}
