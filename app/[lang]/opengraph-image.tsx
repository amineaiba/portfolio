import { siteConfig } from "@/lib/siteConfig";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { LANGS } from "@/lib/i18n/languages";
import { ogImageResponse, ogLang } from "./_og";

// The picture shown when the home page is shared (WhatsApp, LinkedIn, X...).
export const alt = `${siteConfig.name}, software and AI engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default function OpengraphImage({ params }: { params: { lang: string } }) {
  const lang = ogLang(params.lang);
  return ogImageResponse(siteConfig.name, dictionaries[lang].footer.tag);
}
