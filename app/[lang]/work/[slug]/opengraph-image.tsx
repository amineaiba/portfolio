import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { LANGS } from "@/lib/i18n/languages";
import { ogImageResponse, ogLang } from "../../_og";

// The picture shown when a project page is shared (WhatsApp, LinkedIn, X...).
// Built ahead of time for every project in every language.
export const alt = `${siteConfig.name} project`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Metadata routes do not inherit params from layout.tsx, so list both here.
export function generateStaticParams() {
  return LANGS.flatMap((lang) => PROJECTS.map((p) => ({ lang, slug: p.slug })));
}

export default function OpengraphImage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) return new Response("Not found", { status: 404 });

  const lang = ogLang(params.lang);
  const item = dictionaries[lang].projects.items[index];
  const domain = siteConfig.url.replace("https://", "");

  return ogImageResponse(item.name, item.page.title, `${siteConfig.name} · ${domain}`);
}
