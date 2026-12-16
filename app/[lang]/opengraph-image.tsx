import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { LANGS, isLang } from "@/lib/i18n/languages";

// The picture shown when a page is shared (WhatsApp, LinkedIn, X...).
// Next.js adds it to every page in this language. Colors are the light
// theme from app/globals.css: cream base, ink text, muted, line.
export const alt = `${siteConfig.name}, software and AI engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default function OpengraphImage({ params }: { params: { lang: string } }) {
  // The built-in font has no Arabic letters, so the Arabic image uses English.
  const lang = isLang(params.lang) && params.lang !== "ar" ? params.lang : "en";
  const role = dictionaries[lang].footer.tag;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f6f2ea",
          color: "#1b1a17",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            border: "3px solid #1b1a17",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            letterSpacing: -1,
          }}
        >
          AA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, letterSpacing: -3, lineHeight: 1 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 40, color: "#5e584f", marginTop: 24 }}>{role}</div>
          <div style={{ width: "100%", height: 2, background: "#dcd4c6", marginTop: 48 }} />
          <div style={{ fontSize: 28, color: "#5e584f", marginTop: 24 }}>
            {siteConfig.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    size
  );
}
