import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";
import { isLang } from "@/lib/i18n/languages";

// Shared drawing code for every Open Graph image (home and project pages).
// Colors match the light theme in app/globals.css: cream base, ink text,
// muted text and border line.
const OG_SIZE = { width: 1200, height: 630 };

// The built-in font has no Arabic letters, so Arabic share images fall back
// to English.
export function ogLang(lang: string): "en" | "fr" {
  return isLang(lang) && lang !== "ar" ? lang : "en";
}

export function ogImageResponse(title: string, subtitle: string, footer?: string) {
  const domain = siteConfig.url.replace("https://", "");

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
          <div style={{ fontSize: 96, letterSpacing: -3, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 40, color: "#5e584f", lineHeight: 1.25, marginTop: 24 }}>
            {subtitle}
          </div>
          <div style={{ width: "100%", height: 2, background: "#dcd4c6", marginTop: 48 }} />
          <div style={{ fontSize: 28, color: "#5e584f", marginTop: 24 }}>
            {footer ?? domain}
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
