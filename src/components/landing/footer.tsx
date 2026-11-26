"use client";

/**
 * Footer — deep-teal band: brand + tagline, product/resources/language
 * columns, honest-rights bar. Sticks to the bottom via the page wrapper.
 */

import { ArrowUp, Github, ShieldCheck } from "lucide-react";
import { useI18n, LOCALES } from "@/lib/i18n";
import { LISTING_META } from "@/lib/kernel";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";
import { GITHUB_REPO_URL } from "@/lib/store";

export default function Footer() {
  const { locale, setLocale, t } = useI18n();
  const meta = LISTING_META[locale];

  const productLinks = [
    { href: "#features", label: t.nav.features },
    { href: "#demo", label: t.nav.demo },
    { href: "#screenshots", label: t.nav.screenshots },
    { href: "#premium", label: t.nav.premium },
    { href: "#download", label: t.nav.download },
  ];

  const resourceLinks = [
    { href: asset("/privacy-policy.html"), label: t.footer.privacy, external: true },
    { href: "#top", label: t.footer.viewOnGithub, github: true },
  ];

  return (
    <footer className="mt-auto bg-[#042f2e] text-teal-50/90">
      <div className="noise-bg">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <span className="block h-11 w-11 overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/15">
                    <img src={asset("/icons/app_icon.svg")} alt="" className="h-full w-full object-cover" />
                </span>
                <div className="leading-tight">
                  <p className="text-lg font-extrabold text-white">{meta.name}</p>
                  <p className="text-xs font-semibold text-teal-300/80">{meta.subtitle}</p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-teal-100/70">{meta.short}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-2 text-xs font-bold text-teal-200 ring-1 ring-white/10">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-300" aria-hidden />
                {t.footer.tagline}
              </p>
            </div>

            {/* Product */}
            <nav aria-label={t.footer.product}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300/90">
                {t.footer.product}
              </p>
              <ul className="mt-4 space-y-2.5">
                {productLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="inline-block py-1.5 text-sm text-teal-100/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Resources */}
            <nav aria-label={t.footer.resources}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300/90">
                {t.footer.resources}
              </p>
              <ul className="mt-4 space-y-2.5">
                {resourceLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.github ? GITHUB_REPO_URL : l.href}
                      {...(l.external || l.github ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex items-center gap-1.5 py-1.5 text-sm text-teal-100/75 transition-colors hover:text-white"
                    >
                      {l.github && <Github className="h-3.5 w-3.5" aria-hidden />}
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Languages */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300/90">
                {t.footer.languages}
              </p>
              <ul className="mt-4 grid max-w-64 grid-cols-2 gap-1.5 sm:grid-cols-3">
                {LOCALES.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      onClick={() => setLocale(l.code)}
                      aria-current={l.code === locale}
                      className={cn(
                        "flex h-10 items-center justify-center rounded-full px-3 text-center text-xs font-semibold leading-tight ring-1 transition-all",
                        l.code === locale
                          ? "bg-white text-teal-950 ring-white"
                          : "bg-white/5 text-teal-100/75 ring-white/10 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      {l.native}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-center text-xs text-teal-100/60">{t.footer.rights}</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-2 text-xs font-bold text-teal-100/80 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
              {t.common.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
