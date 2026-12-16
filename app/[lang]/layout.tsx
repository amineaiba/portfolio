import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Newsreader, Readex_Pro } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import SkipLink from "@/components/SkipLink";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { LANGS, isLang } from "@/lib/i18n/languages";
import "../globals.css";

// Fonts are loaded and self-hosted by Next.js. Each one exposes a CSS
// variable that Tailwind reads (see tailwind.config.ts fontFamily).
// - Newsreader: the serif for headings.
// - Inter: the body text.
// - Readex Pro: Arabic. The two above have no Arabic letters, so in Arabic
//   globals.css swaps both variables to this one.
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const arabic = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
  preload: false, // only used on the Arabic pages
});

// One page tree per language: / (English), /fr and /ar. middleware.ts sends
// unprefixed URLs here as "en", so every page is built ahead of time in
// all three languages.
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Shared SEO defaults. Each page adds its own title, canonical URL and
// hreflang links (see lib/seo.ts). metadataBase makes the Open Graph image
// and other relative URLs resolve to the real site.
export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const t = dictionaries[isLang(params.lang) ? params.lang : "en"];
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.seo.title, template: `%s · ${siteConfig.name}` },
    description: t.seo.description,
    authors: [{ name: siteConfig.name }],
  };
}

// Browser UI color for mobile (matches the light base / dark base; keep in sync with globals.css).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#151412" },
  ],
};

// This script runs BEFORE the page paints. It reads the saved theme from
// localStorage and applies it to <html> so there's no flash of the wrong
// theme on first load. Default: light. (The language needs no script: it is
// in the URL, so the server already sends the right lang and dir.)
const noFlashScript = `
(function () {
  try {
    var theme = localStorage.getItem('theme') || 'light';
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme !== 'dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  // Paths with a dot (like /foo.php) skip middleware.ts and land here: 404 them.
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      // "light" is applied here so the very first server render is already
      // light (matching the default). The script above corrects it if the
      // visitor previously chose dark.
      className={`light ${serif.variable} ${sans.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider lang={lang} t={dictionaries[lang]}>
            {/* Accessibility: lets keyboard users jump straight to the
                content. It lives inside LanguageProvider so its text is
                translated. Hidden until focused. */}
            <SkipLink />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
