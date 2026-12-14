import type { Metadata, Viewport } from "next";
import { Inter, Newsreader, Readex_Pro } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import SkipLink from "@/components/SkipLink";
import "./globals.css";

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
  preload: false, // only needed when the visitor picks Arabic
});

// SEO + social-share metadata. metadataBase makes the Open Graph image and
// other relative URLs resolve to the real site.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.seo.description,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  // Show up nicely to search engines.
  robots: { index: true, follow: true },
};

// Browser UI color for mobile (matches the light base / dark base; keep in sync with globals.css).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#151412" },
  ],
};

// This script runs BEFORE the page paints. It reads the saved theme and
// language from localStorage and applies them to <html> so there's no flash
// of the wrong theme or layout direction on first load. Defaults: light + en.
const noFlashScript = `
(function () {
  try {
    var theme = localStorage.getItem('theme') || 'light';
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme !== 'dark');

    var lang = localStorage.getItem('lang') || 'en';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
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
          <LanguageProvider>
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
