import type { MetadataRoute } from "next";
import { PRODUCTS } from "./catalog";
import { SITE_URL } from "./site";
import { PAGE_KEYS, path } from "./i18n";
import { LINEUP } from "./lineup";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const corp = PAGE_KEYS.flatMap((k) =>
    (["en", "ja"] as const).map((lang) => ({
      url: `${SITE_URL}${path(lang, k)}`,
      changeFrequency: "monthly" as const,
      priority: k === "home" ? 1 : 0.8,
      alternates: { languages: { en: `${SITE_URL}${path("en", k)}`, ja: `${SITE_URL}${path("ja", k)}` } },
    })),
  );
  const lineup = LINEUP.flatMap((p) =>
    (["en", "ja"] as const).map((lang) => ({
      url: `${SITE_URL}${path(lang, "lineup")}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: { en: `${SITE_URL}/lineup/${p.slug}`, ja: `${SITE_URL}/ja/lineup/${p.slug}` } },
    })),
  );
  return [
    ...corp,
    ...lineup,
    { url: `${SITE_URL}/products`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/legal`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
