"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { UI_STRINGS, type Locale, type UIStr } from "@/lib/ui-strings";

export const LOCALES: {
  code: Locale;
  native: string;
  english: string;
  dir: "ltr" | "rtl";
  flag: string;
}[] = [
  { code: "ar", native: "العربية", english: "Arabic", dir: "rtl", flag: "🇸🇦" },
  { code: "de", native: "Deutsch", english: "German", dir: "ltr", flag: "🇩🇪" },
  { code: "en", native: "English", english: "English", dir: "ltr", flag: "🇬🇧" },
  { code: "es", native: "Español", english: "Spanish", dir: "ltr", flag: "🇪🇸" },
  { code: "fr", native: "Français", english: "French", dir: "ltr", flag: "🇫🇷" },
  { code: "id", native: "Bahasa Indonesia", english: "Indonesian", dir: "ltr", flag: "🇮🇩" },
  { code: "ja", native: "日本語", english: "Japanese", dir: "ltr", flag: "🇯🇵" },
  { code: "tr", native: "Türkçe", english: "Turkish", dir: "ltr", flag: "🇹🇷" },
];

const STORAGE_KEY = "ssc-locale";

type I18nContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  setLocale: (l: Locale) => void;
  t: UIStr;
  fmtNum: (n: number | string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const EASTERN_ARABIC = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

function toEasternDigits(s: string): string {
  return s.replace(/[0-9]/g, (d) => EASTERN_ARABIC[Number(d)]);
}

function detectLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && LOCALES.some((l) => l.code === saved)) return saved as Locale;
    const nav = window.navigator.language?.slice(0, 2).toLowerCase();
    if (nav && LOCALES.some((l) => l.code === nav)) return nav as Locale;
  } catch {
    /* ignore */
  }
  return "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const detected = detectLocale();
    // client-only locale detection (localStorage / navigator)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocaleState(detected);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const dir = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
  }, [locale, dir]);

  const fmtNum = useCallback(
    (n: number | string) => {
      const s = typeof n === "number" ? String(n) : n;
      return locale === "ar" ? toEasternDigits(s) : s;
    },
    [locale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir,
      isRtl: dir === "rtl",
      setLocale,
      t: UI_STRINGS[locale],
      fmtNum,
    }),
    [locale, dir, setLocale, fmtNum],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

/** Picks the right value from a kernel {lang: string} map, with EN fallback. */
export function pick(
  map: Record<string, string>,
  locale: Locale,
): string {
  return map[locale] ?? map.en ?? Object.values(map)[0] ?? "";
}
