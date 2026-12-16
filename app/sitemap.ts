import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";
import { LANGS, localePath } from "@/lib/i18n/languages";
import { languageUrls } from "@/lib/seo";

// /sitemap.xml: every page in every language, each with links to its
// other-language versions.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...PROJECTS.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: (siteConfig.url + localePath(lang, path)).replace(/\/$/, ""),
      alternates: { languages: languageUrls(path) },
    }))
  );
}
