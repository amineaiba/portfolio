import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { LANGS } from "@/lib/i18n/languages";
import { languageUrls, pageUrl } from "@/lib/seo";

// /sitemap.xml: every page in every language, each with links to its
// other-language versions. Uses pageUrl so <loc>, hreflang and canonical match.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...PROJECTS.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: pageUrl(lang, path),
      alternates: { languages: languageUrls(path) },
    }))
  );
}
