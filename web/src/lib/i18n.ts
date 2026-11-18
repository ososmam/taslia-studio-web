export const langs = ["en", "ar"] as const;
export type Lang = (typeof langs)[number];
export type L10n = { en: string; ar: string };

export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);
export const pick = (t: L10n | undefined, lang: Lang) => t?.[lang] || t?.en || "";

export const dict = {
  en: {
    dir: "ltr",
    other: "عربي",
    nav: { games: "Games", studio: "Studio" },
    heroTitle: ["Small games.", "Big family fun."],
    heroSub: "Hyper-casual mobile games you can pick up in a second and play together.",
    heroCta: "Play our games",
    nextSlot: "Next game in the box",
    gamesTitle: "Our games",
    gamesSub: "Every one is free to play on your phone.",
    studioTitle: "A tiny studio that makes playful games.",
    studioBody:
      "Taslia Studio builds quick, colorful games that anyone in the family can play in a minute and keep coming back to. No long tutorials, no fuss: just tap and play.",
    contact: "Say hello",
    support: "Support",
    privacy: "Privacy policy",
    terms: "Terms & conditions",
    getOn: "Get it on",
    offStore: "Not in the app stores right now.",
    back: "All games",
    loading: "Loading…",
    notFound: "We couldn't find that game. It may have moved.",
    rights: "Taslia Studio. Game names and logos are trademarks of Taslia Studio.",
  },
  ar: {
    dir: "rtl",
    other: "English",
    nav: { games: "ألعابنا", studio: "الاستوديو" },
    heroTitle: ["ألعاب صغيرة.", "متعة كبيرة للعائلة."],
    heroSub: "ألعاب جوال خفيفة تبدأها في ثانية وتلعبها مع الجميع.",
    heroCta: "العب ألعابنا",
    nextSlot: "لعبتنا القادمة في الطريق",
    gamesTitle: "ألعابنا",
    gamesSub: "كلها مجانية على هاتفك.",
    studioTitle: "استوديو صغير يصنع ألعابًا مرحة.",
    studioBody:
      "يصنع استوديو تسلية ألعابًا سريعة وملوّنة يستطيع أي فرد في العائلة لعبها خلال دقيقة والعودة إليها كل يوم. بلا شروحات طويلة ولا تعقيد: المس والعب.",
    contact: "راسلنا",
    support: "الدعم",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    getOn: "حمّلها من",
    offStore: "غير متاحة في متاجر التطبيقات حاليًا.",
    back: "كل الألعاب",
    loading: "جارٍ التحميل…",
    notFound: "لم نجد هذه اللعبة. ربما نُقلت.",
    rights: "استوديو تسلية. أسماء الألعاب وشعاراتها علامات تجارية لاستوديو تسلية.",
  },
} as const;

export const SUPPORT_EMAIL = "support@tasliastudio.tech";
