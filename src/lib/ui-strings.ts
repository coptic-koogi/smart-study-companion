import type { Locale } from "@/lib/i18n";

export type { Locale };

export type FAQItem = { q: string; a: string };
export type StatItem = { value: string; label: string };

export type UIStr = {
  nav: {
    features: string;
    demo: string;
    screenshots: string;
    premium: string;
    faq: string;
    download: string;
    github: string;
    language: string;
    theme: string;
    light: string;
    dark: string;
    menu: string;
  };
  hero: {
    tryDemo: string;
    getApp: string;
    free: string;
  };
  stats: StatItem[];
  demo: {
    title: string;
    sub: string;
    hint: string;
    note: string;
    tabs: { home: string; focus: string; cards: string; timetable: string; grades: string };
    home: {
      morning: string;
      afternoon: string;
      evening: string;
      plan: string;
      tasks: string;
      nextExam: string;
      daysLeft: string;
      day: string;
      goals: string;
      streak: string;
      days: string;
      done: string;
      progress: string;
    };
    focus: {
      presets: string;
      sessionGoal: string;
      ambient: string;
      mixHint: string;
      distractionLog: string;
      focusScore: string;
      honest: string;
      start: string;
      pause: string;
      reset: string;
      breathe: string;
      sessionDone: string;
      deep: string;
    };
    cards: {
      decks: string;
      again: string;
      hard: string;
      good: string;
      easy: string;
      tapToFlip: string;
      card: string;
      of: string;
      reviewed: string;
      nextIn: string;
      master: string;
    };
    timetable: {
      title: string;
      weekA: string;
      weekB: string;
      today: string;
      noClasses: string;
      conflict: string;
    };
    grades: {
      title: string;
      weightedAvg: string;
      gpa: string;
      readiness: string;
      examIn: string;
      days: string;
    };
  };
  sections: {
    featuresTitle: string;
    featuresSub: string;
    screensTitle: string;
    screensSub: string;
    premiumTitle: string;
    premiumSub: string;
    privacyTitle: string;
    privacySub: string;
    faqTitle: string;
    faqSub: string;
  };
  premium: {
    free: string;
    freeTag: string;
    freeList: string[];
    prem: string;
    premTag: string;
    premList: string[];
    popular: string;
    priceNote: string;
    cta: string;
    per: string;
  };
  privacy: { bullets: string[] };
  faq: FAQItem[];
  cta: {
    sub: string;
    google: string;
    apple: string;
    soon: string;
    appleSoon: string;
    watchGithub: string;
    stores: string;
  };
  footer: {
    product: string;
    resources: string;
    languages: string;
    privacy: string;
    viewOnGithub: string;
    package: string;
    rights: string;
    tagline: string;
  };
  common: { backToTop: string; min: string; dayShort: string };
};

const en: UIStr = {
  nav: {
    features: "Features",
    demo: "Live demo",
    screenshots: "Screenshots",
    premium: "Pricing",
    faq: "FAQ",
    download: "Download",
    github: "GitHub",
    language: "Language",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    menu: "Menu",
  },
  hero: {
    tryDemo: "Try the live demo",
    getApp: "Get the app",
    free: "Free forever for the essentials",
  },
  stats: [
    { value: "100%", label: "offline-first" },
    { value: "8", label: "languages, fully localized" },
    { value: "0", label: "accounts needed" },
    { value: "12", label: "achievements to unlock" },
    { value: "8", label: "ambient sounds to mix" },
    { value: "SM-2", label: "real spaced repetition" },
  ],
  demo: {
    title: "Don’t just read — try it live",
    sub: "This is a real mini-version of the app, running in your browser with the app’s own demo data. Check tasks off, run the timer, flip cards — and switch the language to watch everything adapt.",
    hint: "Fully interactive — tap anything",
    note: "The full app goes even further.",
    tabs: { home: "Today", focus: "Focus", cards: "Cards", timetable: "Timetable", grades: "Grades" },
    home: {
      morning: "Good morning",
      afternoon: "Good afternoon",
      evening: "Good evening",
      plan: "Today’s plan",
      tasks: "Tasks",
      nextExam: "Next exam",
      daysLeft: "days left",
      day: "day left",
      goals: "Goals",
      streak: "Focus streak",
      days: "days",
      done: "Done",
      progress: "Progress",
    },
    focus: {
      presets: "Focus presets",
      sessionGoal: "Session goal",
      ambient: "Ambient sounds",
      mixHint: "Drag to mix",
      distractionLog: "Distraction log",
      focusScore: "Focus score",
      honest: "honest & explainable",
      start: "Start",
      pause: "Pause",
      reset: "Reset",
      breathe: "Breathing pacer",
      sessionDone: "Session complete — well done!",
      deep: "Deep Focus",
    },
    cards: {
      decks: "Decks",
      again: "Again",
      hard: "Hard",
      good: "Good",
      easy: "Easy",
      tapToFlip: "Tap the card to flip it",
      card: "Card",
      of: "of",
      reviewed: "Reviewed",
      nextIn: "Next in",
      master: "mastered",
    },
    timetable: {
      title: "Weekly timetable",
      weekA: "Week A",
      weekB: "Week B",
      today: "Today",
      noClasses: "No classes",
      conflict: "Conflict detected",
    },
    grades: {
      title: "Grade book",
      weightedAvg: "Weighted average",
      gpa: "GPA",
      readiness: "Exam readiness",
      examIn: "in",
      days: "days",
    },
  },
  sections: {
    featuresTitle: "Everything a real student life needs",
    featuresSub: "One calm app for planning, deep focus, memory and progress — no bloat, no accounts, no noise.",
    screensTitle: "Real screenshots, real data",
    screensSub: "Every image below is a genuine capture of the running app — localized in your language, right now.",
    premiumTitle: "Honest pricing",
    premiumSub: "The essentials stay free forever. Premium removes ads and unlocks every theme.",
    privacyTitle: "Private by design, not by policy",
    privacySub: "No account, no tracking, no servers — your entire study life lives in one file, on your device, that you alone control.",
    faqTitle: "Questions, answered",
    faqSub: "Everything students and parents ask before the first session.",
  },
  premium: {
    free: "Free",
    freeTag: "Everything you need to start",
    freeList: [
      "Full planner: tasks, subtasks, smart recurrence",
      "Focus timer with all presets",
      "SM-2 flashcards with import & export",
      "Grade book, statistics and analytics",
      "8 languages, 100% offline",
    ],
    prem: "Premium",
    premTag: "For those who want it all",
    premList: [
      "Removes all ads — forever",
      "Unlocks every theme",
      "Fair subscription, or one-time lifetime purchase",
      "Backs an independent, ad-free app",
    ],
    popular: "Most popular",
    priceNote: "Cancel anytime. Lifetime means lifetime.",
    cta: "Get it on Google Play",
    per: "one-time or subscription",
  },
  privacy: {
    bullets: [
      "100% offline-first: every feature works without a connection",
      "No accounts, no tracking, no analytics, no servers",
      "Your data lives in one file on your device",
      "Export a full backup anytime — or delete everything with one tap",
    ],
  },
  faq: [
    {
      q: "Does it really work offline?",
      a: "Yes — completely. Smart Study is offline-first: every feature works without a connection, and your data is stored locally on your device.",
    },
    {
      q: "Do I need an account?",
      a: "No. There are no accounts, no sign-ups and no servers. Install it and start studying — that’s it.",
    },
    {
      q: "Which languages does it support?",
      a: "Eight fully-localized languages: Arabic, English, French, Spanish, German, Turkish, Indonesian and Japanese — including full right-to-left layout and Eastern Arabic numerals in Arabic.",
    },
    {
      q: "What happens to my data?",
      a: "It never leaves your device. No tracking, no cloud, no third parties. You can export a complete backup anytime — or delete everything with a single tap.",
    },
    {
      q: "How much does it cost?",
      a: "The essentials are free forever. Smart Study Premium removes ads and unlocks every theme — as a fair subscription or a one-time lifetime purchase.",
    },
    {
      q: "Which platforms are supported?",
      a: "Android is available now on Google Play; iOS is coming soon to the App Store — phones and tablets, in 8 languages.",
    },
  ],
  cta: {
    sub: "Smart Study Companion is available now on Google Play — and coming soon to the App Store. Worldwide, in 8 languages, fully offline.",
    google: "Get it on Google Play",
    apple: "Download on the App Store",
    soon: "Available now on Google Play",
    appleSoon: "Coming soon",
    watchGithub: "Follow the project on GitHub",
    stores: "on Google Play now — App Store soon",
  },
  footer: {
    product: "Product",
    resources: "Resources",
    languages: "Language",
    privacy: "Privacy policy",
    viewOnGithub: "View on GitHub",
    package: "Store media kit",
    rights: "© 2025 Smart Study Companion. All rights reserved.",
    tagline: "No account. No tracking. No internet required.",
  },
  common: { backToTop: "Back to top", min: "min", dayShort: "d" },
};

const ar: UIStr = {
  nav: {
    features: "الميزات",
    demo: "ديمو حي",
    screenshots: "اللقطات",
    premium: "الأسعار",
    faq: "الأسئلة الشائعة",
    download: "تحميل",
    github: "جيت هاب",
    language: "اللغة",
    theme: "المظهر",
    light: "فاتح",
    dark: "داكن",
    menu: "القائمة",
  },
  hero: {
    tryDemo: "جرّب الديمو الحي",
    getApp: "حمّل التطبيق",
    free: "مجاني للأبد في أساسياته",
  },
  stats: [
    { value: "١٠٠٪", label: "يعمل دون إنترنت أولًا" },
    { value: "٨", label: "لغات مترجمة بالكامل" },
    { value: "٠", label: "حسابات مطلوبة" },
    { value: "١٢", label: "إنجازًا لتفتحه" },
    { value: "٨", label: "أصواتًا محيطة تمزجها" },
    { value: "SM-2", label: "تكرار متباعد حقيقي" },
  ],
  demo: {
    title: "لا تقرأ فقط — جرّبه حيًّا",
    sub: "هذه نسخة مصغرة حقيقية من التطبيق تعمل في متصفحك ببيانات العرض الخاصة بالتطبيق نفسه. أنجز المهام، شغّل المؤقت، اقلب البطاقات — وبدّل اللغة لترى كل شيء يتكيّف.",
    hint: "تفاعلي بالكامل — المس أي شيء",
    note: "التطبيق الكامل يذهب أبعد من ذلك.",
    tabs: { home: "اليوم", focus: "التركيز", cards: "البطاقات", timetable: "الجدول", grades: "الدرجات" },
    home: {
      morning: "صباح الخير",
      afternoon: "طاب يومك",
      evening: "مساء الخير",
      plan: "خطة اليوم",
      tasks: "المهام",
      nextExam: "الامتحان القادم",
      daysLeft: "يومًا متبقيًا",
      day: "يوم متبقٍ",
      goals: "الأهداف",
      streak: "سلسلة التركيز",
      days: "أيام",
      done: "أُنجزت",
      progress: "التقدّم",
    },
    focus: {
      presets: "إعدادات التركيز",
      sessionGoal: "هدف الجلسة",
      ambient: "الأصوات المحيطة",
      mixHint: "اسحب للمزج",
      distractionLog: "سجل المشتتات",
      focusScore: "درجة التركيز",
      honest: "صادقة وقابلة للتفسير",
      start: "ابدأ",
      pause: "أوقف",
      reset: "تصفير",
      breathe: "منظّم التنفس",
      sessionDone: "اكتملت الجلسة — أحسنت!",
      deep: "تركيز عميق",
    },
    cards: {
      decks: "الحزم",
      again: "أعِد",
      hard: "صعب",
      good: "جيد",
      easy: "سهل",
      tapToFlip: "المس البطاقة لقلبها",
      card: "بطاقة",
      of: "من",
      reviewed: "رُوجعت",
      nextIn: "القادمة بعد",
      master: "أتقنتها",
    },
    timetable: {
      title: "الجدول الأسبوعي",
      weekA: "الأسبوع أ",
      weekB: "الأسبوع ب",
      today: "اليوم",
      noClasses: "لا محاضرات",
      conflict: "تعارض مكتشف",
    },
    grades: {
      title: "دفتر الدرجات",
      weightedAvg: "المعدل المرجّح",
      gpa: "المعدل التراكمي",
      readiness: "جاهزية الامتحان",
      examIn: "بعد",
      days: "يومًا",
    },
  },
  sections: {
    featuresTitle: "كل ما تحتاجه حياة دراسية حقيقية",
    featuresSub: "تطبيق هادئ واحد للتخطيط والتركيز العميق والحفظ والتقدّم — بلا حشو، بلا حسابات، بلا ضجيج.",
    screensTitle: "لقطات حقيقية وبيانات حقيقية",
    screensSub: "كل صورة أدناه التقاط حقيقي من التطبيق وهو يعمل — مترجمة بلغتك، الآن.",
    premiumTitle: "أسعار صادقة",
    premiumSub: "الأساسيات مجانية للأبد. النسخة المدفوعة تزيل الإعلانات وتفتح كل المظاهر.",
    privacyTitle: "خصوصية بالتصميم، لا بالوعود",
    privacySub: "بلا حساب، بلا تتبّع، بلا خوادم — حياتك الدراسية كلها في ملف واحد على جهازك، تتحكم به وحدك.",
    faqTitle: "أسئلة، وأجوبة صريحة",
    faqSub: "كل ما يسأله الطلاب والأهالي قبل أول جلسة مذاكرة.",
  },
  premium: {
    free: "مجاني",
    freeTag: "كل ما تحتاجه للبداية",
    freeList: [
      "مخطط كامل: مهام ومهام فرعية وتكرار ذكي",
      "مؤقّت تركيز بكل الإعدادات",
      "بطاقات SM-2 مع استيراد وتصدير",
      "دفتر درجات وإحصاءات وتحليلات",
      "٨ لغات، وتعمل دون إنترنت ١٠٠٪",
    ],
    prem: "المدفوعة",
    premTag: "لمن يريد كل شيء",
    premList: [
      "تزيل كل الإعلانات — للأبد",
      "تفتح كل المظاهر",
      "اشتراك عادل أو شراء واحد مدى الحياة",
      "تدعم تطبيقًا مستقلًا بلا إعلانات",
    ],
    popular: "الأكثر اختيارًا",
    priceNote: "ألغِ متى شئت. مدى الحياة تعني مدى الحياة.",
    cta: "احصل عليه من Google Play",
    per: "دفعة واحدة أو اشتراك",
  },
  privacy: {
    bullets: [
      "يعمل دون إنترنت أولًا: كل ميزة تعمل بلا اتصال",
      "بلا حسابات ولا تتبّع ولا تحليلات ولا خوادم",
      "بياناتك في ملف واحد على جهازك",
      "صدّر نسخة احتياطية كاملة متى شئت — أو امسح كل شيء بلمسة",
    ],
  },
  faq: [
    {
      q: "هل يعمل حقًا دون إنترنت؟",
      a: "نعم — تمامًا. التطبيق يعمل دون اتصال أولًا: كل ميزة تعمل بلا إنترنت، وبياناتك محفوظة محليًا على جهازك.",
    },
    {
      q: "هل أحتاج إلى حساب؟",
      a: "لا. لا حسابات ولا تسجيل ولا خوادم. ثبّت التطبيق وابدأ المذاكرة — هذا كل شيء.",
    },
    {
      q: "ما اللغات المدعومة؟",
      a: "ثماني لغات مترجمة بالكامل: العربية والإنجليزية والفرنسية والإسبانية والألمانية والتركية والإندونيسية واليابانية — مع تخطيط من اليمين لليسار والأرقام العربية الشرقية في العربية.",
    },
    {
      q: "ماذا يحدث لبياناتي؟",
      a: "لا تغادر جهازك أبدًا. لا تتبّع ولا سحابة ولا أطراف ثالثة. يمكنك تصدير نسخة احتياطية كاملة متى شئت — أو مسح كل شيء بلمسة واحدة.",
    },
    {
      q: "كم تكلفة التطبيق؟",
      a: "الأساسيات مجانية للأبد. النسخة المدفوعة من «Smart Study» تزيل الإعلانات وتفتح كل المظاهر — باشتراك عادل أو بشراء واحد مدى الحياة.",
    },
    {
      q: "ما المنصات المدعومة؟",
      a: "أندرويد متاح الآن على «Google Play»، و«iOS» قريبًا على «App Store» — للهواتف والأجهزة اللوحية، بثماني لغات.",
    },
  ],
  cta: {
    sub: "تطبيق «رفيق المذاكرة الذكي» متاح الآن على «Google Play»، وقريبًا على «App Store» — عالميًا، بثماني لغات، وبعمل كامل دون إنترنت.",
    google: "احصل عليه من Google Play",
    apple: "حمّله من App Store",
    soon: "متاح الآن على Google Play",
    appleSoon: "قريبًا",
    watchGithub: "تابع المشروع على GitHub",
    stores: "على Google Play الآن — وApp Store قريبًا",
  },
  footer: {
    product: "المنتج",
    resources: "الموارد",
    languages: "اللغة",
    privacy: "سياسة الخصوصية",
    viewOnGithub: "المستودع على GitHub",
    package: "حزمة وسائط المتاجر",
    rights: "© ٢٠٢٥ رفيق المذاكرة الذكي. جميع الحقوق محفوظة.",
    tagline: "بلا حساب. بلا تتبّع. بلا إنترنت مطلوبًا.",
  },
  common: { backToTop: "العودة للأعلى", min: "د", dayShort: "ي" },
};

const fr: UIStr = {
  nav: {
    features: "Fonctionnalités",
    demo: "Démo live",
    screenshots: "Captures",
    premium: "Tarifs",
    faq: "FAQ",
    download: "Télécharger",
    github: "GitHub",
    language: "Langue",
    theme: "Thème",
    light: "Clair",
    dark: "Sombre",
    menu: "Menu",
  },
  hero: {
    tryDemo: "Essayer la démo live",
    getApp: "Obtenir l’app",
    free: "Gratuit à vie pour l’essentiel",
  },
  stats: [
    { value: "100 %", label: "hors ligne d’abord" },
    { value: "8", label: "langues entièrement traduites" },
    { value: "0", label: "compte requis" },
    { value: "12", label: "succès à débloquer" },
    { value: "8", label: "sons d’ambiance à mélanger" },
    { value: "SM-2", label: "répétition espacée réelle" },
  ],
  demo: {
    title: "Ne lis pas seulement — essaie en direct",
    sub: "Voici une véritable mini-version de l’app qui tourne dans ton navigateur avec les propres données de démonstration de l’application. Coche des tâches, lance le minuteur, retourne des cartes — et change de langue pour tout voir s’adapter.",
    hint: "Totalement interactif — touche tout",
    note: "L’app complète va encore plus loin.",
    tabs: { home: "Aujourd’hui", focus: "Focus", cards: "Cartes", timetable: "Emploi du temps", grades: "Notes" },
    home: {
      morning: "Bonjour",
      afternoon: "Bon après-midi",
      evening: "Bonsoir",
      plan: "Plan du jour",
      tasks: "Tâches",
      nextExam: "Prochain examen",
      daysLeft: "jours restants",
      day: "jour restant",
      goals: "Objectifs",
      streak: "Série de focus",
      days: "jours",
      done: "Terminé",
      progress: "Progression",
    },
    focus: {
      presets: "Préréglages de focus",
      sessionGoal: "Objectif de séance",
      ambient: "Sons d’ambiance",
      mixHint: "Glisse pour mélanger",
      distractionLog: "Registre des distractions",
      focusScore: "Score de focus",
      honest: "honnête & explicable",
      start: "Démarrer",
      pause: "Pause",
      reset: "Réinitialiser",
      breathe: "Guide de respiration",
      sessionDone: "Séance terminée — bravo !",
      deep: "Focus profond",
    },
    cards: {
      decks: "Paquets",
      again: "À revoir",
      hard: "Difficile",
      good: "Correct",
      easy: "Facile",
      tapToFlip: "Touche la carte pour la retourner",
      card: "Carte",
      of: "sur",
      reviewed: "Révisées",
      nextIn: "Prochaine dans",
      master: "maîtrisées",
    },
    timetable: {
      title: "Emploi du temps hebdomadaire",
      weekA: "Semaine A",
      weekB: "Semaine B",
      today: "Aujourd’hui",
      noClasses: "Pas de cours",
      conflict: "Conflit détecté",
    },
    grades: {
      title: "Carnet de notes",
      weightedAvg: "Moyenne pondérée",
      gpa: "Moyenne générale",
      readiness: "Préparation à l’examen",
      examIn: "dans",
      days: "jours",
    },
  },
  sections: {
    featuresTitle: "Tout ce qu’exige une vraie vie d’étudiant",
    featuresSub: "Une seule app calme pour planifier, se concentrer, mémoriser et progresser — sans superflu, sans compte, sans bruit.",
    screensTitle: "Captures d’écran réelles, données réelles",
    screensSub: "Chaque image ci-dessous est une vraie capture de l’app en cours d’exécution — traduite dans ta langue, maintenant.",
    premiumTitle: "Une tarification honnête",
    premiumSub: "L’essentiel reste gratuit à vie. Premium supprime les pubs et débloque tous les thèmes.",
    privacyTitle: "Privé par conception, pas par promesse",
    privacySub: "Pas de compte, pas de traçage, pas de serveurs — toute ta vie d’étudiant tient dans un seul fichier, sur ton appareil, que toi seul contrôles.",
    faqTitle: "Des questions ? Des réponses.",
    faqSub: "Tout ce que les étudiants et les parents demandent avant la première séance.",
  },
  premium: {
    free: "Gratuit",
    freeTag: "Tout ce qu’il faut pour commencer",
    freeList: [
      "Planificateur complet : tâches, sous-tâches, récurrence intelligente",
      "Minuteur de focus avec tous les préréglages",
      "Cartes SM-2 avec import et export",
      "Carnet de notes, statistiques et analyses",
      "8 langues, 100 % hors ligne",
    ],
    prem: "Premium",
    premTag: "Pour ceux qui veulent tout",
    premList: [
      "Supprime toutes les pubs — pour toujours",
      "Débloque tous les thèmes",
      "Abonnement équitable, ou achat unique à vie",
      "Soutient une app indépendante, sans pub",
    ],
    popular: "Le plus choisi",
    priceNote: "Annule quand tu veux. À vie, c’est à vie.",
    cta: "Disponible sur Google Play",
    per: "paiement unique ou abonnement",
  },
  privacy: {
    bullets: [
      "100 % hors ligne d’abord : chaque fonction marche sans connexion",
      "Ni comptes, ni traçage, ni analyse, ni serveurs",
      "Tes données tiennent dans un seul fichier sur ton appareil",
      "Exporte une sauvegarde complète quand tu veux — ou efface tout d’un geste",
    ],
  },
  faq: [
    {
      q: "Ça marche vraiment hors ligne ?",
      a: "Oui — totalement. Smart Study est pensé hors ligne d’abord : chaque fonction marche sans connexion, et tes données restent sur ton appareil.",
    },
    {
      q: "Faut-il un compte ?",
      a: "Non. Aucun compte, aucune inscription, aucun serveur. Installe l’app et étudie — c’est tout.",
    },
    {
      q: "Quelles langues sont prises en charge ?",
      a: "Huit langues entièrement traduites : allemand, anglais, arabe, espagnol, français, indonésien, japonais et turc — avec mise en page droite-à-gauche et chiffres orientaux en arabe.",
    },
    {
      q: "Que deviennent mes données ?",
      a: "Elles ne quittent jamais ton appareil. Pas de traçage, pas de cloud, pas de tiers. Exporte une sauvegarde complète quand tu veux — ou supprime tout d’un simple geste.",
    },
    {
      q: "Combien ça coûte ?",
      a: "L’essentiel est gratuit à vie. Smart Study Premium supprime les pubs et débloque tous les thèmes — en abonnement équitable ou en achat unique à vie.",
    },
    {
      q: "Quelles plateformes sont prises en charge ?",
      a: "Android est disponible dès maintenant sur Google Play ; iOS arrive bientôt sur l’App Store — téléphones et tablettes, en 8 langues.",
    },
  ],
  cta: {
    sub: "Smart Study Companion est disponible dès maintenant sur Google Play — et bientôt sur l’App Store. Dans le monde entier, en 8 langues, entièrement hors ligne.",
    google: "Disponible sur Google Play",
    apple: "Télécharger sur l’App Store",
    soon: "Disponible sur Google Play",
    appleSoon: "Bientôt disponible",
    watchGithub: "Suis le projet sur GitHub",
    stores: "sur Google Play dès maintenant — bientôt sur l’App Store",
  },
  footer: {
    product: "Produit",
    resources: "Ressources",
    languages: "Langue",
    privacy: "Politique de confidentialité",
    viewOnGithub: "Voir sur GitHub",
    package: "Kit média des stores",
    rights: "© 2025 Smart Study Companion. Tous droits réservés.",
    tagline: "Sans compte. Sans traçage. Sans Internet requis.",
  },
  common: { backToTop: "Haut de page", min: "min", dayShort: "j" },
};

const es: UIStr = {
  nav: {
    features: "Funciones",
    demo: "Demo en vivo",
    screenshots: "Capturas",
    premium: "Precios",
    faq: "Preguntas",
    download: "Descargar",
    github: "GitHub",
    language: "Idioma",
    theme: "Tema",
    light: "Claro",
    dark: "Oscuro",
    menu: "Menú",
  },
  hero: {
    tryDemo: "Probar la demo en vivo",
    getApp: "Conseguir la app",
    free: "Gratis para siempre en lo esencial",
  },
  stats: [
    { value: "100%", label: "sin conexión ante todo" },
    { value: "8", label: "idiomas totalmente traducidos" },
    { value: "0", label: "cuentas necesarias" },
    { value: "12", label: "logros por desbloquear" },
    { value: "8", label: "sonidos ambientales para mezclar" },
    { value: "SM-2", label: "repetición espaciada real" },
  ],
  demo: {
    title: "No solo leas — pruébalo en vivo",
    sub: "Esta es una miniversión real de la app, funcionando en tu navegador con los datos de demostración de la propia app. Marca tareas, inicia el temporizador, voltea tarjetas — y cambia de idioma para ver cómo se adapta todo.",
    hint: "Totalmente interactivo — toca cualquier cosa",
    note: "La app completa llega aún más lejos.",
    tabs: { home: "Hoy", focus: "Enfoque", cards: "Tarjetas", timetable: "Horario", grades: "Notas" },
    home: {
      morning: "Buenos días",
      afternoon: "Buenas tardes",
      evening: "Buenas noches",
      plan: "Plan de hoy",
      tasks: "Tareas",
      nextExam: "Próximo examen",
      daysLeft: "días restantes",
      day: "día restante",
      goals: "Metas",
      streak: "Racha de enfoque",
      days: "días",
      done: "Hecho",
      progress: "Progreso",
    },
    focus: {
      presets: "Ajustes de enfoque",
      sessionGoal: "Objetivo de la sesión",
      ambient: "Sonidos ambientales",
      mixHint: "Arrastra para mezclar",
      distractionLog: "Registro de distracciones",
      focusScore: "Puntuación de enfoque",
      honest: "honesta y explicable",
      start: "Iniciar",
      pause: "Pausar",
      reset: "Reiniciar",
      breathe: "Guía de respiración",
      sessionDone: "Sesión completada — ¡bien hecho!",
      deep: "Enfoque profundo",
    },
    cards: {
      decks: "Mazos",
      again: "Otra vez",
      hard: "Difícil",
      good: "Bien",
      easy: "Fácil",
      tapToFlip: "Toca la tarjeta para voltearla",
      card: "Tarjeta",
      of: "de",
      reviewed: "Repasadas",
      nextIn: "Próxima en",
      master: "dominadas",
    },
    timetable: {
      title: "Horario semanal",
      weekA: "Semana A",
      weekB: "Semana B",
      today: "Hoy",
      noClasses: "Sin clases",
      conflict: "Conflicto detectado",
    },
    grades: {
      title: "Libreta de notas",
      weightedAvg: "Promedio ponderado",
      gpa: "Promedio general",
      readiness: "Preparación para el examen",
      examIn: "en",
      days: "días",
    },
  },
  sections: {
    featuresTitle: "Todo lo que necesita una vida estudiantil real",
    featuresSub: "Una sola app tranquila para planificar, concentrarte, memorizar y avanzar — sin relleno, sin cuentas, sin ruido.",
    screensTitle: "Capturas reales, datos reales",
    screensSub: "Cada imagen de abajo es una captura genuina de la app en ejecución — traducida a tu idioma, ahora mismo.",
    premiumTitle: "Precios honestos",
    premiumSub: "Lo esencial es gratis para siempre. Premium quita los anuncios y desbloquea todos los temas.",
    privacyTitle: "Privado por diseño, no por promesa",
    privacySub: "Sin cuenta, sin rastreo, sin servidores — toda tu vida de estudio vive en un solo archivo, en tu dispositivo, que solo tú controlas.",
    faqTitle: "Preguntas, respondidas",
    faqSub: "Todo lo que estudiantes y familias preguntan antes de la primera sesión.",
  },
  premium: {
    free: "Gratis",
    freeTag: "Todo lo necesario para empezar",
    freeList: [
      "Planificador completo: tareas, subtareas, recurrencia inteligente",
      "Temporizador de enfoque con todos los ajustes",
      "Tarjetas SM-2 con importación y exportación",
      "Libreta de notas, estadísticas y análisis",
      "8 idiomas, 100% sin conexión",
    ],
    prem: "Premium",
    premTag: "Para quienes lo quieren todo",
    premList: [
      "Elimina todos los anuncios — para siempre",
      "Desbloquea todos los temas",
      "Suscripción justa, o pago único de por vida",
      "Apoya una app independiente, sin anuncios",
    ],
    popular: "La más elegida",
    priceNote: "Cancela cuando quieras. De por vida es de por vida.",
    cta: "Disponible en Google Play",
    per: "pago único o suscripción",
  },
  privacy: {
    bullets: [
      "100% sin conexión ante todo: cada función funciona sin internet",
      "Sin cuentas, sin rastreo, sin analíticas, sin servidores",
      "Tus datos viven en un solo archivo en tu dispositivo",
      "Exporta una copia completa cuando quieras — o borra todo con un toque",
    ],
  },
  faq: [
    {
      q: "¿Funciona realmente sin conexión?",
      a: "Sí — totalmente. Smart Study está pensado para funcionar sin conexión: cada función opera sin internet y tus datos se guardan en tu dispositivo.",
    },
    {
      q: "¿Necesito una cuenta?",
      a: "No. No hay cuentas, registros ni servidores. Instala la app y empieza a estudiar — eso es todo.",
    },
    {
      q: "¿Qué idiomas admite?",
      a: "Ocho idiomas totalmente traducidos: alemán, árabe, español, francés, inglés, indonesio, japonés y turco — incluida la disposición de derecha a izquierda y los numerales arábigos orientales en árabe.",
    },
    {
      q: "¿Qué pasa con mis datos?",
      a: "Nunca salen de tu dispositivo. Sin rastreo, sin nube, ni terceros. Exporta una copia completa cuando quieras — o elimina todo con un solo toque.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Lo esencial es gratis para siempre. Smart Study Premium quita los anuncios y desbloquea todos los temas — con una suscripción justa o un pago único de por vida.",
    },
    {
      q: "¿Qué plataformas admite?",
      a: "Android ya está disponible en Google Play; iOS llegará pronto al App Store — teléfonos y tabletas, en 8 idiomas.",
    },
  ],
  cta: {
    sub: "Smart Study Companion ya está disponible en Google Play — y llegará pronto al App Store. En todo el mundo, en 8 idiomas, totalmente sin conexión.",
    google: "Disponible en Google Play",
    apple: "Descárgala en el App Store",
    soon: "Ya disponible en Google Play",
    appleSoon: "Próximamente",
    watchGithub: "Sigue el proyecto en GitHub",
    stores: "en Google Play ya — pronto en el App Store",
  },
  footer: {
    product: "Producto",
    resources: "Recursos",
    languages: "Idioma",
    privacy: "Política de privacidad",
    viewOnGithub: "Ver en GitHub",
    package: "Kit de medios para tiendas",
    rights: "© 2025 Smart Study Companion. Todos los derechos reservados.",
    tagline: "Sin cuenta. Sin rastreo. Sin conexión requerida.",
  },
  common: { backToTop: "Volver arriba", min: "min", dayShort: "d" },
};

const de: UIStr = {
  nav: {
    features: "Funktionen",
    demo: "Live-Demo",
    screenshots: "Screenshots",
    premium: "Preise",
    faq: "FAQ",
    download: "Laden",
    github: "GitHub",
    language: "Sprache",
    theme: "Design",
    light: "Hell",
    dark: "Dunkel",
    menu: "Menü",
  },
  hero: {
    tryDemo: "Live-Demo starten",
    getApp: "App holen",
    free: "Dauerhaft gratis im Kern",
  },
  stats: [
    { value: "100 %", label: "Offline-first" },
    { value: "8", label: "Sprachen, komplett übersetzt" },
    { value: "0", label: "Konten nötig" },
    { value: "12", label: "Erfolge freischalten" },
    { value: "8", label: "Umgebungsklänge mischen" },
    { value: "SM-2", label: "echtes Spaced Repetition" },
  ],
  demo: {
    title: "Nicht nur lesen — live ausprobieren",
    sub: "Das ist eine echte Mini-Version der App, die direkt im Browser mit den echten Demo-Daten der App läuft. Aufgaben abhaken, Timer starten, Karten umdrehen — und die Sprache wechseln und sehen, wie sich alles anpasst.",
    hint: "Voll interaktiv — tippe einfach an",
    note: "Die volle App kann noch mehr.",
    tabs: { home: "Heute", focus: "Fokus", cards: "Karten", timetable: "Stundenplan", grades: "Noten" },
    home: {
      morning: "Guten Morgen",
      afternoon: "Guten Tag",
      evening: "Guten Abend",
      plan: "Plan für heute",
      tasks: "Aufgaben",
      nextExam: "Nächste Klausur",
      daysLeft: "Tage übrig",
      day: "Tag übrig",
      goals: "Ziele",
      streak: "Fokus-Serie",
      days: "Tage",
      done: "Fertig",
      progress: "Fortschritt",
    },
    focus: {
      presets: "Fokus-Voreinstellungen",
      sessionGoal: "Sitzungsziel",
      ambient: "Umgebungsklänge",
      mixHint: "Zum Mischen ziehen",
      distractionLog: "Ablenkungs-Log",
      focusScore: "Fokus-Score",
      honest: "ehrlich & nachvollziehbar",
      start: "Start",
      pause: "Pause",
      reset: "Zurücksetzen",
      breathe: "Atem-Rhythmus",
      sessionDone: "Sitzung abgeschlossen — gut gemacht!",
      deep: "Tiefen-Fokus",
    },
    cards: {
      decks: "Stapel",
      again: "Nochmal",
      hard: "Schwer",
      good: "Gut",
      easy: "Leicht",
      tapToFlip: "Karte antippen zum Umdrehen",
      card: "Karte",
      of: "von",
      reviewed: "Wiederholt",
      nextIn: "Nächste in",
      master: "gemeistert",
    },
    timetable: {
      title: "Wochen-Stundenplan",
      weekA: "Woche A",
      weekB: "Woche B",
      today: "Heute",
      noClasses: "Keine Kurse",
      conflict: "Konflikt erkannt",
    },
    grades: {
      title: "Notenbuch",
      weightedAvg: "Gewichteter Durchschnitt",
      gpa: "Notendurchschnitt",
      readiness: "Klausur-Bereitschaft",
      examIn: "in",
      days: "Tagen",
    },
  },
  sections: {
    featuresTitle: "Alles, was ein echtes Studentenleben braucht",
    featuresSub: "Eine ruhige App für Planung, tiefe Konzentration, Gedächtnis und Fortschritt — ohne Ballast, ohne Konten, ohne Lärm.",
    screensTitle: "Echte Screenshots, echte Daten",
    screensSub: "Jedes Bild unten ist eine echte Aufnahme der laufenden App — gerade in deiner Sprache übersetzt.",
    premiumTitle: "Ehrliche Preise",
    premiumSub: "Das Wesentliche bleibt dauerhaft gratis. Premium entfernt Werbung und schaltet alle Designs frei.",
    privacyTitle: "Privat durch Design, nicht durch Versprechen",
    privacySub: "Kein Konto, kein Tracking, keine Server — dein gesamtes Studentenleben liegt in einer einzigen Datei auf deinem Gerät, die nur du kontrollierst.",
    faqTitle: "Fragen — beantwortet",
    faqSub: "Alles, was Studierende und Eltern vor der ersten Sitzung fragen.",
  },
  premium: {
    free: "Gratis",
    freeTag: "Alles für den Start",
    freeList: [
      "Vollständiger Planer: Aufgaben, Teilaufgaben, smarte Wiederholung",
      "Fokus-Timer mit allen Voreinstellungen",
      "SM-2-Karten mit Import & Export",
      "Notenbuch, Statistiken und Analysen",
      "8 Sprachen, 100 % offline",
    ],
    prem: "Premium",
    premTag: "Für alle, die alles wollen",
    premList: [
      "Entfernt sämtliche Werbung — für immer",
      "Schaltet alle Designs frei",
      "Faires Abo oder Einmalkauf für immer",
      "Unterstützt eine unabhängige App ohne Werbung",
    ],
    popular: "Am beliebtesten",
    priceNote: "Jederzeit kündbar. Für immer heißt für immer.",
    cta: "Jetzt bei Google Play",
    per: "Einmalzahlung oder Abo",
  },
  privacy: {
    bullets: [
      "100 % Offline-first: jede Funktion funktioniert ohne Verbindung",
      "Keine Konten, kein Tracking, keine Analyse, keine Server",
      "Deine Daten liegen in einer einzigen Datei auf deinem Gerät",
      "Jederzeit ein vollständiges Backup exportieren — oder alles mit einem Tipp löschen",
    ],
  },
  faq: [
    {
      q: "Funktioniert das wirklich offline?",
      a: "Ja — komplett. Smart Study ist Offline-first konzipiert: Jede Funktion läuft ohne Verbindung, und deine Daten liegen lokal auf deinem Gerät.",
    },
    {
      q: "Brauche ich ein Konto?",
      a: "Nein. Es gibt keine Konten, keine Registrierung und keine Server. App installieren und loslernen — das war’s.",
    },
    {
      q: "Welche Sprachen werden unterstützt?",
      a: "Acht vollständig übersetzte Sprachen: Arabisch, Deutsch, Englisch, Französisch, Indonesisch, Japanisch, Spanisch und Türkisch — inklusive Rechts-nach-links-Layout und arabischen Zahlen im Arabischen.",
    },
    {
      q: "Was passiert mit meinen Daten?",
      a: "Sie verlassen dein Gerät nie. Kein Tracking, keine Cloud, keine Dritten. Exportiere jederzeit ein vollständiges Backup — oder lösche alles mit einem Tipp.",
    },
    {
      q: "Was kostet die App?",
      a: "Das Wesentliche bleibt dauerhaft gratis. Smart Study Premium entfernt Werbung und schaltet alle Designs frei — als faires Abo oder als Einmalkauf für immer.",
    },
    {
      q: "Welche Plattformen werden unterstützt?",
      a: "Android ist jetzt bei Google Play verfügbar; iOS folgt in Kürze im App Store — für Smartphones und Tablets, in 8 Sprachen.",
    },
  ],
  cta: {
    sub: "Smart Study Companion ist jetzt bei Google Play verfügbar — und erscheint in Kürze im App Store. Weltweit, in 8 Sprachen, vollständig offline.",
    google: "Jetzt bei Google Play",
    apple: "Im App Store laden",
    soon: "Jetzt bei Google Play",
    appleSoon: "In Kürze",
    watchGithub: "Folge dem Projekt auf GitHub",
    stores: "jetzt bei Google Play — bald im App Store",
  },
  footer: {
    product: "Produkt",
    resources: "Ressourcen",
    languages: "Sprache",
    privacy: "Datenschutzerklärung",
    viewOnGithub: "Auf GitHub ansehen",
    package: "Store-Media-Kit",
    rights: "© 2025 Smart Study Companion. Alle Rechte vorbehalten.",
    tagline: "Ohne Konto. Ohne Tracking. Ohne Internet nötig.",
  },
  common: { backToTop: "Nach oben", min: "Min", dayShort: "T" },
};

const tr: UIStr = {
  nav: {
    features: "Özellikler",
    demo: "Canlı demo",
    screenshots: "Ekran görüntüleri",
    premium: "Fiyatlar",
    faq: "SSS",
    download: "İndir",
    github: "GitHub",
    language: "Dil",
    theme: "Tema",
    light: "Açık",
    dark: "Koyu",
    menu: "Menü",
  },
  hero: {
    tryDemo: "Canlı demoyu dene",
    getApp: "Uygulamayı indir",
    free: "Temel özellikler sonsuza dek ücretsiz",
  },
  stats: [
    { value: "%100", label: "önce çevrimdışı" },
    { value: "8", label: "tam çevrilmiş dil" },
    { value: "0", label: "hesap gerekir" },
    { value: "12", label: "açılacak başarım" },
    { value: "8", label: "karıştırılacak ortam sesi" },
    { value: "SM-2", label: "gerçek aralıklı tekrar" },
  ],
  demo: {
    title: "Sadece okuma — canlı dene",
    sub: "Bu, uygulamanın kendi demo verileriyle tarayıcında çalışan gerçek bir mini sürümü. Görevleri işaretle, zamanlayıcıyı başlat, kartları çevir — dili değiştir ve her şeyin nasıl uyum sağladığını gör.",
    hint: "Tamamen etkileşimli — her şeye dokun",
    note: "Tam uygulama daha da ileri gidiyor.",
    tabs: { home: "Bugün", focus: "Odak", cards: "Kartlar", timetable: "Ders programı", grades: "Notlar" },
    home: {
      morning: "Günaydın",
      afternoon: "İyi günler",
      evening: "İyi akşamlar",
      plan: "Bugünün planı",
      tasks: "Görevler",
      nextExam: "Sıradaki sınav",
      daysLeft: "gün kaldı",
      day: "gün kaldı",
      goals: "Hedefler",
      streak: "Odak serisi",
      days: "gün",
      done: "Bitti",
      progress: "İlerleme",
    },
    focus: {
      presets: "Odak hazır ayarları",
      sessionGoal: "Oturum hedefi",
      ambient: "Ortam sesleri",
      mixHint: "Karıştırmak için sürükle",
      distractionLog: "Dikkat dağınıklığı günlüğü",
      focusScore: "Odak puanı",
      honest: "dürüst ve açıklanabilir",
      start: "Başlat",
      pause: "Duraklat",
      reset: "Sıfırla",
      breathe: "Nefes ritmi",
      sessionDone: "Oturum tamamlandı — aferin!",
      deep: "Derin Odak",
    },
    cards: {
      decks: "Desteler",
      again: "Tekrar",
      hard: "Zor",
      good: "İyi",
      easy: "Kolay",
      tapToFlip: "Çevirmek için karta dokun",
      card: "Kart",
      of: "/",
      reviewed: "Tekrar edildi",
      nextIn: "Sıradaki",
      master: "öğrenildi",
    },
    timetable: {
      title: "Haftalık ders programı",
      weekA: "A haftası",
      weekB: "B haftası",
      today: "Bugün",
      noClasses: "Ders yok",
      conflict: "Çakışma tespit edildi",
    },
    grades: {
      title: "Not defteri",
      weightedAvg: "Ağırlıklı ortalama",
      gpa: "Genel ortalama",
      readiness: "Sınav hazırlığı",
      examIn: "",
      days: "gün içinde",
    },
  },
  sections: {
    featuresTitle: "Gerçek bir öğrenci hayatının ihtiyaç duyduğu her şey",
    featuresSub: "Planlama, derin odak, hafıza ve ilerleme için tek sakin uygulama — gereksiz özellik, hesap, gürültü yok.",
    screensTitle: "Gerçek ekran görüntüleri, gerçek veriler",
    screensSub: "Aşağıdaki her görsel, çalışan uygulamanın gerçek bir kaydı — şu anda senin dilinde.",
    premiumTitle: "Dürüst fiyatlandırma",
    premiumSub: "Temel özellikler sonsuza dek ücretsiz. Premium reklamları kaldırır ve tüm temaları açar.",
    privacyTitle: "Tasarımdan gelen gizlilik, vaat değil",
    privacySub: "Hesap yok, takip yok, sunucu yok — tüm öğrenci hayatın, yalnızca senin kontrol ettiğin tek bir dosyada, cihazında.",
    faqTitle: "Sorular, cevaplarıyla",
    faqSub: "Öğrencilerin ve ailelerin ilk çalışmadan önce sorduğu her şey.",
  },
  premium: {
    free: "Ücretsiz",
    freeTag: "Başlamak için gereken her şey",
    freeList: [
      "Eksiksiz planlayıcı: görevler, alt görevler, akıllı tekrar",
      "Tüm hazır ayarlarla odak zamanlayıcısı",
      "İçe/dışa aktarmalı SM-2 kartlar",
      "Not defteri, istatistik ve analizler",
      "8 dil, %100 çevrimdışı",
    ],
    prem: "Premium",
    premTag: "Her şeyi isteyenler için",
    premList: [
      "Tüm reklamları kaldırır — sonsuza dek",
      "Tüm temaları açar",
      "Adil abonelik ya da tek seferlik ömür boyu satın alma",
      "Reklamsız, bağımsız bir uygulamayı destekler",
    ],
    popular: "En çok seçilen",
    priceNote: "İstediğin zaman iptal et. Ömür boyu demek ömür boyu demek.",
    cta: "Google Play’den al",
    per: "tek ödeme veya abonelik",
  },
  privacy: {
    bullets: [
      "%100 önce çevrimdışı: her özellik bağlantısız çalışır",
      "Hesap yok, takip yok, analiz yok, sunucu yok",
      "Verilerin cihazındaki tek bir dosyada yaşar",
      "İstediğin an tam yedek al — ya da tek dokunuşla her şeyi sil",
    ],
  },
  faq: [
    {
      q: "Gerçekten çevrimdışı çalışıyor mu?",
      a: "Evet — tamamen. Smart Study önce-çevrimdışı ilkesiyle tasarlandı: her özellik bağlantısız çalışır ve verilerin cihazında saklanır.",
    },
    {
      q: "Hesap açmam gerekiyor mu?",
      a: "Hayır. Hesap yok, kayıt yok, sunucu yok. Uygulamayı kur ve çalışmaya başla — hepsi bu.",
    },
    {
      q: "Hangi diller destekleniyor?",
      a: "Tamamen çevrilmiş sekiz dil: Arapça, Almanca, Endonezce, Fransızca, İngilizce, İspanyolca, Japonca ve Türkçe — Arapçada sağdan-sola düzen ve doğu rakamları dahil.",
    },
    {
      q: "Verilerime ne oluyor?",
      a: "Cihazından asla çıkmaz. Takip yok, bulut yok, üçüncü taraflar yok. İstediğin an tam yedek alabilir — ya da tek dokunuşla her şeyi silebilirsin.",
    },
    {
      q: "Fiyatı ne?",
      a: "Temel özellikler sonsuza dek ücretsiz. Smart Study Premium reklamları kaldırır ve tüm temaları açar — adil bir abonelik ya da tek seferlik ömür boyu satın alma olarak.",
    },
    {
      q: "Hangi platformlar destekleniyor?",
      a: "Android şimdi Google Play’de; iOS yakında App Store’da — telefonlar ve tabletler için, 8 dilde.",
    },
  ],
  cta: {
    sub: "Smart Study Companion şimdi Google Play’de — ve yakında App Store’da. Dünya genelinde, 8 dilde, tamamen çevrimdışı.",
    google: "Google Play’de",
    apple: "App Store’dan indir",
    soon: "Şimdi Google Play’de",
    appleSoon: "Yakında",
    watchGithub: "Projeyi GitHub’da takip et",
    stores: "şimdi Google Play’de — yakında App Store’da",
  },
  footer: {
    product: "Ürün",
    resources: "Kaynaklar",
    languages: "Dil",
    privacy: "Gizlilik politikası",
    viewOnGithub: "GitHub’da görüntüle",
    package: "Mağaza medya kiti",
    rights: "© 2025 Smart Study Companion. Tüm hakları saklıdır.",
    tagline: "Hesap yok. Takip yok. İnternet gerekmez.",
  },
  common: { backToTop: "Yukarı dön", min: "dk", dayShort: "g" },
};

const id: UIStr = {
  nav: {
    features: "Fitur",
    demo: "Demo langsung",
    screenshots: "Tangkapan layar",
    premium: "Harga",
    faq: "Tanya jawab",
    download: "Unduh",
    github: "GitHub",
    language: "Bahasa",
    theme: "Tema",
    light: "Terang",
    dark: "Gelap",
    menu: "Menu",
  },
  hero: {
    tryDemo: "Coba demo langsung",
    getApp: "Dapatkan aplikasi",
    free: "Gratis selamanya untuk fitur inti",
  },
  stats: [
    { value: "100%", label: "offline-first" },
    { value: "8", label: "bahasa, diterjemahkan penuh" },
    { value: "0", label: "akun yang dibutuhkan" },
    { value: "12", label: "pencapaian untuk dibuka" },
    { value: "8", label: "suara ambient untuk dicampur" },
    { value: "SM-2", label: "spaced repetition sungguhan" },
  ],
  demo: {
    title: "Jangan hanya membaca — coba langsung",
    sub: "Ini versi mini asli dari aplikasi, berjalan di peramban dengan data demo milik aplikasi itu sendiri. Centang tugas, jalankan timer, balik kartu — dan ganti bahasa untuk melihat semuanya menyesuaikan.",
    hint: "Sepenuhnya interaktif — ketuk apa saja",
    note: "Aplikasi lengkapnya bahkan lebih jauh lagi.",
    tabs: { home: "Hari ini", focus: "Fokus", cards: "Kartu", timetable: "Jadwal", grades: "Nilai" },
    home: {
      morning: "Selamat pagi",
      afternoon: "Selamat siang",
      evening: "Selamat malam",
      plan: "Rencana hari ini",
      tasks: "Tugas",
      nextExam: "Ujian berikutnya",
      daysLeft: "hari lagi",
      day: "hari lagi",
      goals: "Tujuan",
      streak: "Rangkaian fokus",
      days: "hari",
      done: "Selesai",
      progress: "Kemajuan",
    },
    focus: {
      presets: "Preset fokus",
      sessionGoal: "Target sesi",
      ambient: "Suara ambient",
      mixHint: "Geser untuk mencampur",
      distractionLog: "Catatan distraksi",
      focusScore: "Skor fokus",
      honest: "jujur & bisa dijelaskan",
      start: "Mulai",
      pause: "Jeda",
      reset: "Atur ulang",
      breathe: "Pemandu napas",
      sessionDone: "Sesi selesai — kerja bagus!",
      deep: "Fokus Mendalam",
    },
    cards: {
      decks: "Deck",
      again: "Ulangi",
      hard: "Sulit",
      good: "Baik",
      easy: "Mudah",
      tapToFlip: "Ketuk kartu untuk membalik",
      card: "Kartu",
      of: "dari",
      reviewed: "Direview",
      nextIn: "Berikutnya dalam",
      master: "dikuasai",
    },
    timetable: {
      title: "Jadwal mingguan",
      weekA: "Minggu A",
      weekB: "Minggu B",
      today: "Hari ini",
      noClasses: "Tidak ada kelas",
      conflict: "Bentrok terdeteksi",
    },
    grades: {
      title: "Buku nilai",
      weightedAvg: "Rata-rata tertimbang",
      gpa: "IPK",
      readiness: "Kesiapan ujian",
      examIn: "dalam",
      days: "hari",
    },
  },
  sections: {
    featuresTitle: "Semua yang dibutuhkan kehidupan mahasiswa sungguhan",
    featuresSub: "Satu aplikasi tenang untuk merencanakan, fokus mendalam, mengingat, dan berkembang — tanpa bonus berlebih, tanpa akun, tanpa kebisingan.",
    screensTitle: "Tangkapan layar nyata, data nyata",
    screensSub: "Setiap gambar di bawah adalah tangkapan asli aplikasi yang sedang berjalan — diterjemahkan ke bahasamu, sekarang.",
    premiumTitle: "Harga yang jujur",
    premiumSub: "Fitur inti tetap gratis selamanya. Premium menghapus iklan dan membuka semua tema.",
    privacyTitle: "Privat karena desain, bukan janji",
    privacySub: "Tanpa akun, tanpa pelacakan, tanpa server — seluruh kehidupan belajarmu tersimpan dalam satu file, di perangkatmu, yang hanya kamu yang mengendalikan.",
    faqTitle: "Pertanyaan, terjawab",
    faqSub: "Semua yang ditanyakan mahasiswa dan orang tua sebelum sesi pertama.",
  },
  premium: {
    free: "Gratis",
    freeTag: "Semua yang kamu butuhkan untuk mulai",
    freeList: [
      "Perencana lengkap: tugas, sub-tugas, pengulangan cerdas",
      "Timer fokus dengan semua preset",
      "Kartu SM-2 dengan impor & ekspor",
      "Buku nilai, statistik, dan analitik",
      "8 bahasa, 100% offline",
    ],
    prem: "Premium",
    premTag: "Untuk yang menginginkan semuanya",
    premList: [
      "Menghapus semua iklan — selamanya",
      "Membuka semua tema",
      "Langganan yang adil, atau sekali bayar seumur hidup",
      "Mendukung aplikasi independen tanpa iklan",
    ],
    popular: "Paling dipilih",
    priceNote: "Batalkan kapan saja. Seumur hidup berarti seumur hidup.",
    cta: "Dapatkan di Google Play",
    per: "sekali bayar atau langganan",
  },
  privacy: {
    bullets: [
      "100% offline-first: setiap fitur berjalan tanpa koneksi",
      "Tanpa akun, tanpa pelacakan, tanpa analitik, tanpa server",
      "Datamu hidup dalam satu file di perangkatmu",
      "Ekspor cadangan penuh kapan saja — atau hapus semuanya dengan satu ketukan",
    ],
  },
  faq: [
    {
      q: "Benarkah bisa bekerja offline?",
      a: "Ya — sepenuhnya. Smart Study dirancang offline-first: setiap fitur berjalan tanpa koneksi, dan datamu tersimpan lokal di perangkatmu.",
    },
    {
      q: "Apakah saya perlu akun?",
      a: "Tidak. Tidak ada akun, pendaftaran, maupun server. Pasang aplikasinya dan mulai belajar — begitu saja.",
    },
    {
      q: "Bahasa apa saja yang didukung?",
      a: "Delapan bahasa yang diterjemahkan penuh: Arab, Inggris, Indonesia, Jepang, Jerman, Prancis, Spanyol, dan Turki — termasuk tata letak kanan-ke-kiri dan angka Arab timur untuk bahasa Arab.",
    },
    {
      q: "Apa yang terjadi pada data saya?",
      a: "Data itu tidak pernah meninggalkan perangkatmu. Tanpa pelacakan, tanpa cloud, tanpa pihak ketiga. Ekspor cadangan lengkap kapan saja — atau hapus semuanya dengan satu ketukan.",
    },
    {
      q: "Berapa harganya?",
      a: "Fitur inti gratis selamanya. Smart Study Premium menghapus iklan dan membuka semua tema — sebagai langganan yang adil atau pembelian sekali bayar seumur hidup.",
    },
    {
      q: "Platform apa saja yang didukung?",
      a: "Android kini tersedia di Google Play; iOS segera hadir di App Store — ponsel dan tablet, dalam 8 bahasa.",
    },
  ],
  cta: {
    sub: "Smart Study Companion kini tersedia di Google Play — dan segera hadir di App Store. Di seluruh dunia, dalam 8 bahasa, sepenuhnya offline.",
    google: "Dapatkan di Google Play",
    apple: "Unduh di App Store",
    soon: "Kini tersedia di Google Play",
    appleSoon: "Segera hadir",
    watchGithub: "Ikuti proyek di GitHub",
    stores: "kini di Google Play — segera di App Store",
  },
  footer: {
    product: "Produk",
    resources: "Sumber daya",
    languages: "Bahasa",
    privacy: "Kebijakan privasi",
    viewOnGithub: "Lihat di GitHub",
    package: "Media kit toko",
    rights: "© 2025 Smart Study Companion. Seluruh hak dilindungi.",
    tagline: "Tanpa akun. Tanpa pelacakan. Tanpa perlu internet.",
  },
  common: { backToTop: "Kembali ke atas", min: "mnt", dayShort: "h" },
};

const ja: UIStr = {
  nav: {
    features: "機能",
    demo: "ライブデモ",
    screenshots: "スクリーンショット",
    premium: "料金",
    faq: "よくある質問",
    download: "ダウンロード",
    github: "GitHub",
    language: "言語",
    theme: "テーマ",
    light: "ライト",
    dark: "ダーク",
    menu: "メニュー",
  },
  hero: {
    tryDemo: "ライブデモを試す",
    getApp: "アプリを入手",
    free: "基本機能はずっと無料",
  },
  stats: [
    { value: "100%", label: "オフラインファースト" },
    { value: "8", label: "言語に完全対応" },
    { value: "0", label: "アカウント不要" },
    { value: "12", label: "個の実績" },
    { value: "8", label: "種類の環境音ミックス" },
    { value: "SM-2", label: "本物の間隔反復" },
  ],
  demo: {
    title: "読むだけじゃなく、その場で試そう",
    sub: "これはアプリ本体のデモデータでブラウザ上で動く本物のミニバージョン。タスクにチェック、タイマー起動、カードをめくる — 言語を切り替えるとすべてが対応する様子を見られます。",
    hint: "すべて操作できます — 触ってみてください",
    note: "フルバージョンはさらに上を行きます。",
    tabs: { home: "今日", focus: "集中", cards: "カード", timetable: "時間割", grades: "成績" },
    home: {
      morning: "おはようございます",
      afternoon: "こんにちは",
      evening: "こんばんは",
      plan: "今日のプラン",
      tasks: "タスク",
      nextExam: "次の試験",
      daysLeft: "日後",
      day: "日後",
      goals: "目標",
      streak: "集中ストリーク",
      days: "日",
      done: "完了",
      progress: "進捗",
    },
    focus: {
      presets: "集中プリセット",
      sessionGoal: "セッションの目標",
      ambient: "環境音",
      mixHint: "スライドしてミックス",
      distractionLog: "気が散った記録",
      focusScore: "集中スコア",
      honest: "正直で説明できる",
      start: "スタート",
      pause: "一時停止",
      reset: "リセット",
      breathe: "呼吸ペース",
      sessionDone: "セッション完了 — お疲れさまでした！",
      deep: "ディープフォーカス",
    },
    cards: {
      decks: "デッキ",
      again: "もう一度",
      hard: "難しい",
      good: "まあまあ",
      easy: "簡単",
      tapToFlip: "カードをタップしてめくる",
      card: "カード",
      of: "/",
      reviewed: "復習済み",
      nextIn: "次回",
      master: "枚マスター",
    },
    timetable: {
      title: "週間時間割",
      weekA: "A週",
      weekB: "B週",
      today: "今日",
      noClasses: "授業なし",
      conflict: "重複を検出",
    },
    grades: {
      title: "成績表",
      weightedAvg: "加重平均",
      gpa: "GPA",
      readiness: "試験準備度",
      examIn: "あと",
      days: "日",
    },
  },
  sections: {
    featuresTitle: "本物の学生生活に必要なすべて",
    featuresSub: "計画・深い集中・記憶・成長をひとつの静かなアプリで — 無駄なく、アカウントなし、ノイズなし。",
    screensTitle: "本物のスクリーンショット、本物のデータ",
    screensSub: "下の画像はどれも実際に動いているアプリの本当のキャプチャ — 今、あなたの言語で表示されています。",
    premiumTitle: "正直な料金体系",
    premiumSub: "基本機能はずっと無料。Premiumは広告を消し、すべてのテーマを解放します。",
    privacyTitle: "約束でなく、設計で守るプライバシー",
    privacySub: "アカウントなし、追跡なし、サーバーなし — 学生生活のすべては、あなただけが管理する端末内のたった一つのファイルに。",
    faqTitle: "質問への答え",
    faqSub: "最初のセッション前に学生と保護者が尋ねるすべて。",
  },
  premium: {
    free: "無料",
    freeTag: "始めるのに必要なすべて",
    freeList: [
      "フルプランナー：タスク・サブタスク・スマート繰り返し",
      "全プリセット対応の集中タイマー",
      "インポート・エクスポート付きSM-2カード",
      "成績表・統計・分析",
      "8言語、100%オフライン",
    ],
    prem: "Premium",
    premTag: "すべてが欲しい人へ",
    premList: [
      "すべての広告を排除 — 永久に",
      "すべてのテーマを解放",
      "公平なサブスクか、一括の買い切り",
      "広告なしの独立アプリを支援",
    ],
    popular: "一番選ばれています",
    priceNote: "いつでも解約できます。買い切りは一生もの。",
    cta: "Google Playで入手",
    per: "買い切りまたはサブスク",
  },
  privacy: {
    bullets: [
      "100%オフラインファースト：すべての機能が接続なしで動作",
      "アカウント・追跡・分析・サーバーなし",
      "データは端末内のたった一つのファイルに保存",
      "いつでも完全バックアップを書き出せます — またはワンタップで全削除",
    ],
  },
  faq: [
    {
      q: "本当にオフラインで動きますか？",
      a: "はい — 完全に。Smart Studyはオフラインファーストで設計されています。すべての機能が接続なしで動き、データは端末内に保存されます。",
    },
    {
      q: "アカウントは必要ですか？",
      a: "いいえ。アカウントも登録もサーバーもありません。インストールして、すぐ勉強を始められます。",
    },
    {
      q: "どの言語に対応していますか？",
      a: "完全翻訳された8言語：アラビア語、インドネシア語、英語、スペイン語、ドイツ語、トルコ語、フランス語、日本語 — アラビア語では右から左のレイアウトとアラビア数字にも対応します。",
    },
    {
      q: "データはどうなりますか？",
      a: "端末の外に出ることは決してありません。追跡もクラウドも第三者もなし。いつでも完全バックアップを書き出せますし、ワンタップで全削除も可能です。",
    },
    {
      q: "料金はいくらですか？",
      a: "基本機能はずっと無料です。Smart Study Premiumは広告を消し、すべてのテーマを解放します — 公平なサブスクまたは一括の買い切りで。",
    },
    {
      q: "どのプラットフォームに対応していますか？",
      a: "Android版はGoogle Playで配信中。iOS版はまもなくApp Storeに登場します — スマートフォンとタブレットに対応、8言語。",
    },
  ],
  cta: {
    sub: "Smart Study CompanionはGoogle Playで配信中 — App Storeにもまもなく登場。世界中で、8言語で、完全オフライン。",
    google: "Google Playで手に入れる",
    apple: "App Storeからダウンロード",
    soon: "Google Playで配信中",
    appleSoon: "近日公開",
    watchGithub: "GitHubでプロジェクトをフォロー",
    stores: "Google Playで配信中 — App Storeにも近日登場",
  },
  footer: {
    product: "製品",
    resources: "リソース",
    languages: "言語",
    privacy: "プライバシーポリシー",
    viewOnGithub: "GitHubで見る",
    package: "ストアメディアキット",
    rights: "© 2025 Smart Study Companion. All rights reserved.",
    tagline: "アカウントなし。追跡なし。ネット不要。",
  },
  common: { backToTop: "上部へ戻る", min: "分", dayShort: "日" },
};

export const UI_STRINGS: Record<Locale, UIStr> = {
  ar,
  de,
  en,
  es,
  fr,
  id,
  ja,
  tr,
};
