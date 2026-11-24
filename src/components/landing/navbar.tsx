"use client";

/**
 * Navbar — sticky glass header: brand, anchor links, language menu (8
 * languages), theme toggle, download CTA. Mobile: slide-down sheet.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Check, ChevronDown, Download, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useI18n, LOCALES } from "@/lib/i18n";
import { LISTING_META } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const { resolvedTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // mounted flag: render theme icon only on the client (hydration safety)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const appName = LISTING_META[locale].name;
  const dark = resolvedTheme === "dark";

  const links = [
    { href: "#features", label: t.nav.features },
    { href: "#demo", label: t.nav.demo },
    { href: "#screenshots", label: t.nav.screenshots },
    { href: "#premium", label: t.nav.premium },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-[0_8px_30px_-12px_rgba(4,47,46,0.15)]"
          : "bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5" aria-label={appName}>
          <span className="relative block h-9 w-9 overflow-hidden rounded-xl shadow-md ring-1 ring-black/5">
            { }
            <img src={asset("/icons/app_icon.svg")} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold tracking-tight text-foreground">
              {appName}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
              v2.17 · offline-first
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          {/* Language */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.language}
              className="flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              <Globe className="h-4 w-4 text-primary" aria-hidden />
              <span className="hidden sm:inline">{locale.toUpperCase()}</span>
              <ChevronDown
                className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform", langOpen && "rotate-180")}
                aria-hidden
              />
            </button>
            <AnimatePresence>
              {langOpen && (
                <>
                  <button
                    type="button"
                    aria-hidden
                    tabIndex={-1}
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setLangOpen(false)}
                  />
                  <motion.ul
                    role="listbox"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute end-0 z-50 mt-2 max-h-[70vh] w-60 overflow-y-auto rounded-2xl border border-border bg-popover p-1.5 shadow-2xl"
                  >
                    {LOCALES.map((l) => (
                      <li key={l.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={l.code === locale}
                          onClick={() => {
                            setLocale(l.code);
                            setLangOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-start text-sm transition-colors",
                            l.code === locale
                              ? "bg-accent font-bold text-accent-foreground"
                              : "hover:bg-muted",
                          )}
                        >
                          <span className="flex flex-col leading-tight">
                            <span className="font-semibold">{l.native}</span>
                            <span className="text-[11px] text-muted-foreground">{l.english}</span>
                          </span>
                          {l.code === locale && <Check className="h-4 w-4 text-primary" aria-hidden />}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Theme */}
          <button
            type="button"
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label={t.nav.theme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:bg-accent"
          >
            {mounted && dark ? (
              <Sun className="h-4.5 w-4.5" aria-hidden />
            ) : (
              <Moon className="h-4.5 w-4.5" aria-hidden />
            )}
          </button>

          {/* CTA */}
          <a
            href="#download"
            className="hidden h-10 items-center gap-2 rounded-full bg-primary px-4.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-95 sm:flex"
          >
            <Download className="h-4 w-4" aria-hidden />
            {t.nav.download}
          </a>

          {/* Mobile menu */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t.nav.menu}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="glass overflow-hidden border-t border-border/60 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#download"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  {t.nav.download}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
