<div align="center">

<img src="public/icons/app_icon.svg" width="96" alt="Smart Study Companion logo" />

# Smart Study Companion — Landing Page & Live Demo

**Your whole study life, in one calm app — tasks, deep focus, SM-2 flashcards, grades.
Fully offline. No account. No tracking. 8 languages.**

[![Next.js](https://img.shields.io/badge/Next.js%2016-black?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Languages](https://img.shields.io/badge/8%20languages-RTL%20ready-0F766E)](#-languages)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F766E.svg)](LICENSE)

[![Live site](https://img.shields.io/badge/live%20site-coptic--koogi.github.io-0F766E)](https://coptic-koogi.github.io/smart-study-companion/)
[![Google Play](https://img.shields.io/badge/Google%20Play-live-3DDC84?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.coptic_koogi.smart_study)
[![App Store](https://img.shields.io/badge/App%20Store-coming%20soon-lightgrey?logo=apple&logoColor=white)](#)

</div>

<p align="center">
  <img src="public/screenshots/en/hero.jpg" width="200" alt="Dashboard" />
  <img src="public/screenshots/en/focus.jpg" width="200" alt="Deep focus timer" />
  <img src="public/screenshots/en/flashcards.jpg" width="200" alt="SM-2 flashcards" />
  <img src="public/screenshots/en/analytics.jpg" width="200" alt="Analytics" />
</p>

---

## What is this?

This repository is the **official marketing landing page and interactive web demo**
for **Smart Study Companion** — a real, offline-first study app (Flutter, v2.17)
that is **live on Google Play** and coming soon to the App Store.

> **Try it:** <https://coptic-koogi.github.io/smart-study-companion/>
> · **Android:** <https://play.google.com/store/apps/details?id=com.coptic_koogi.smart_study>

The page is not a mock-up: every piece of content comes from the app's own
localization kernel (269 keys × 8 languages), and the embedded **live demo is a
working mini-version of the app** — check tasks off, run the real focus timer,
flip SM-2 flashcards, browse the weekly timetable and the grade book, right in
your browser.

### Highlights

- **Interactive phone demo** — five tabs (Today · Focus · Cards · Timetable ·
  Grades) with live behavior: a counting focus timer with presets (25/5, 50/10,
  60/15, 90/20), an ambient-sound mixer, a distraction log, flippable flashcards
  with honest SM-2 intervals (Again / Hard / Good / Easy), A/B timetable weeks
  with conflict detection, and weighted grade averages.
- **Fully localized in 8 languages** — Arabic (complete RTL + Eastern Arabic
  numerals ٠١٢٣), English, French, Spanish, German, Turkish, Indonesian,
  Japanese. One click switches the whole page, including the store screenshots.
- **Real store screenshots** — 8 art-directed concepts × 8 languages, the exact
  assets produced for Google Play and the App Store launch.
- **Honest marketing** — no fake reviews, no invented numbers: free-vs-premium,
  offline-first, privacy-by-design, and store badges that reflect reality
  (Google Play live, App Store coming soon).
- **Premium craft** — teal brand system, Sora / Cairo / Noto Sans JP type,
  Framer Motion scroll choreography, dark mode, fully responsive, accessible
  (semantic HTML, ARIA, keyboard-friendly).

## 🌍 Languages

| Code | Language | Direction | Numerals |
|------|----------|-----------|----------|
| `ar` | العربية | RTL | ٠١٢٣ Eastern Arabic |
| `en` | English | LTR | Western |
| `fr` | Français | LTR | Western |
| `es` | Español | LTR | Western |
| `de` | Deutsch | LTR | Western |
| `tr` | Türkçe | LTR | Western |
| `id` | Bahasa Indonesia | LTR | Western |
| `ja` | 日本語 | LTR | Western |

The visitor's language is auto-detected from the browser and remembered
(`localStorage`). Switching is instant — no reload.

## 🚀 Quick start

```bash
bun install     # or: npm install
bun run dev     # or: npm run dev
```

Open <http://localhost:3000>.

### Production build (static export)

```bash
NEXT_OUTPUT_EXPORT=1 NEXT_PUBLIC_BASE_PATH= npm run build   # -> ./out
```

## 📦 Deploy to GitHub Pages (automatic)

This repository is already wired to <https://coptic-koogi.github.io/smart-study-companion/>.
The workflow lives in `.github/workflows/deploy.yml`:

1. Push to `main`.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds (`npm install` + static export) and deploys the site
   automatically.

> Deploying to a **user-root** site (`<user>.github.io`)? Remove the
> `NEXT_PUBLIC_BASE_PATH` value in the workflow so assets resolve from `/`,
> and update `SITE_URL` in `src/lib/store.ts`.

## 🗂 Project structure

```
├── src/
│   ├── app/                  # layout, page, global styles (App Router)
│   ├── components/
│   │   ├── landing/          # navbar, hero, features, showcase, pricing,
│   │   │                     # privacy, FAQ, CTA, footer
│   │   └── demo/             # the interactive mini-app (phone + 5 tabs)
│   ├── data/                 # the app's real localization kernel + listings
│   └── lib/                  # i18n engine, typed UI strings (8 locales)
├── public/
│   ├── screenshots/          # 8 concepts × 8 languages (real store shots)
│   ├── icons/                # brand icon in every store/web size
│   └── privacy-policy.html   # single-file, 8-language privacy page
└── .github/workflows/        # GitHub Pages auto-deploy
```

## 🧠 About the real app

**Smart Study Companion** (v2.17) is a Flutter application:

- **Plan your day** — tasks with subtasks, priorities, smart recurrence,
  natural-language quick add, A/B weekly timetable, smart scheduling
- **Focus deeply** — distraction-free timer (25/5 · 50/10 · 60/15 · 90/20),
  Deep Focus mode, 8 mixable ambient sounds, explainable Focus Score,
  breathing pacer during breaks
- **Remember everything** — real Anki-style SM-2 spaced repetition (optional
  FSRS-6), .apkg / CSV import & export, practice quizzes
- **Track what matters** — weighted grade book with a what-if calculator,
  exam countdowns with an honest 5-factor readiness score, heatmaps, streaks,
  habits, attendance, XP, levels, 12 achievements
- **Stay in control** — 100% offline-first, no account, no servers, full
  export, one-tap delete, home-screen widgets, reminders that survive restarts

Launching worldwide on **Google Play** (live now) and the **App Store** (coming soon).

- Google Play: <https://play.google.com/store/apps/details?id=com.coptic_koogi.smart_study>

## 🔒 Privacy

The landing page itself collects nothing — no analytics, no cookies, no
trackers. The app's full privacy policy (8 languages, single file):
[`public/privacy-policy.html`](public/privacy-policy.html).

---

<div dir="rtl" align="center">

## رفيق المذاكرة الذكي — صفحة الهبوط والديمو الحي

**حياتك الدراسية كلها في تطبيق هادئ واحد — مهام، تركيز عميق، بطاقات SM-2، ودرجات.
دون إنترنت تمامًا. بلا حسابات. بلا تتبّع. بثماني لغات.**

</div>

<div dir="rtl" markdown="1">

هذا المستودع هو **صفحة الهبوط الرسمية والديمو التفاعلي** لتطبيق «رفيق المذاكرة الذكي»
(الإصدار 2.17)، وهو **متاح الآن على Google Play** وقريبًا على App Store.

> **جرّبه:** <https://coptic-koogi.github.io/smart-study-companion/>
> · **أندرويد:** <https://play.google.com/store/apps/details?id=com.coptic_koogi.smart_study>

كل المحتوى مأخوذ من **نواة ترجمة التطبيق الحقيقية** (269 مفتاحًا × 8 لغات)،
والديمو المضمّن **نسخة مصغرة عاملة من التطبيق نفسه**: أنجز المهام، شغّل مؤقت
التركيز الحقيقي، اقلب بطاقات SM-2، وتنقّل بين الجدول الأسبوعي ودفتر الدرجات —
كل ذلك داخل متصفحك وبـ8 لغات مع دعم كامل للعربية (من اليمين لليسار والأرقام
الشرقية ٠١٢٣).

### التشغيل محليًا

```bash
npm install
npm run dev
```

ثم افتح <http://localhost:3000>.

### النشر على GitHub Pages

الموقع منشور تلقائيًا على
<https://coptic-koogi.github.io/smart-study-companion/> عبر
`.github/workflows/deploy.yml` — كل دفعة إلى الفرع `main` تُبنى وتُنشر من جديد
(المصدر: **Settings → Pages → GitHub Actions**).

</div>

---

## License

Released under the [MIT License](LICENSE).

The Smart Study Companion name, icon and store assets are © 2025
Smart Study Companion.
