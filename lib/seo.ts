import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";
import { LANGS, localePath, type Lang } from "./i18n/languages";

// Open Graph locale names (language_COUNTRY).
const OG_LOCALE: Record<Lang, string> = { en: "en_US", fr: "fr_FR", ar: "ar_DZ" };

// Full URL for one page in one language, with no trailing slash so sitemap
// <loc>, hreflang and Next.js's canonical tag all match exactly.
export function pageUrl(lang: Lang, path: string) {
  return (siteConfig.url + localePath(lang, path)).replace(/\/$/, "");
}

// The page URL in every language, for hreflang links and the sitemap.
// `path` is the English path, like "/" or "/work/quotify".
export function languageUrls(path: string) {
  const urls: Record<string, string> = {};
  for (const lang of LANGS) urls[lang] = pageUrl(lang, path);
  urls["x-default"] = urls.en;
  return urls;
}

// SEO tags for one page in one language: canonical URL, hreflang links,
// Open Graph and Twitter card. The share image is drawn by
// app/[lang]/opengraph-image.tsx. It is listed here too, because a page that
// sets its own openGraph does not get the image from the folder above it.
export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  const url = pageUrl(lang, path);
  const image = { url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: siteConfig.name };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
