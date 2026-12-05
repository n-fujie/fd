import type { MetadataRoute } from "next";
import { PRODUCTS } from "./catalog";
import { SITE_URL } from "./site";
import { PAGE_KEYS, path } from "./i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const corp = PAGE_KEYS.flatMap((k) =>
    (["en", "ja"] as const).map((lang) => ({
      url: `${SITE_URL}${path(lang, k)}`,
      changeFrequency: "monthly" as const,
      priority: k === "home" ? 1 : 0.8,
      alternates: { languages: { en: `${SITE_URL}${path("en", k)}`, ja: `${SITE_URL}${path("ja", k)}` } },
    })),
  );
  return [
    ...corp,
    { url: `${SITE_URL}/products`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/legal`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
