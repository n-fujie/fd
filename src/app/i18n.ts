/* Bilingual routing. English lives at the root, Japanese under /ja.
 * Legacy pages (/products, /legal, /terms, /privacy, /order/thanks) stay English-only. */

export type Lang = "en" | "ja";
export type PageKey = "home" | "technology" | "lineup" | "research" | "commercialization" | "partnerships" | "about" | "contact";

export const PAGE_KEYS: PageKey[] = ["home", "technology", "lineup", "research", "commercialization", "partnerships", "about", "contact"];

export function path(lang: Lang, key: PageKey): string {
  const base = lang === "ja" ? "/ja" : "";
  if (key === "home") return base || "/";
  return `${base}/${key}`;
}

export const NAV_KEYS: PageKey[] = ["technology", "lineup", "research", "commercialization", "partnerships", "about", "contact"];

export const NAV_LABEL: Record<Lang, Record<PageKey, string>> = {
  en: {
    home: "Home",
    technology: "Technology",
    lineup: "Products",
    research: "R&D",
    commercialization: "Commercialization",
    partnerships: "Partnerships",
    about: "About",
    contact: "Contact",
  },
  ja: {
    home: "ホーム",
    technology: "技術領域",
    lineup: "製品開発",
    research: "研究開発",
    commercialization: "事業化",
    partnerships: "事業連携",
    about: "会社概要",
    contact: "お問い合わせ",
  },
};

export function nav(lang: Lang) {
  return NAV_KEYS.map((k) => ({ label: NAV_LABEL[lang][k], href: path(lang, k) }));
}
