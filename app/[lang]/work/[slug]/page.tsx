import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { isLang } from "@/lib/i18n/languages";
import { pageMetadata } from "@/lib/seo";
import Nav from "@/components/Nav";
import ProjectPage from "@/components/ProjectPage";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

type Params = { lang: string; slug: string };

// One page per project and language: /work/quotify, /fr/work/quotify,
// /ar/work/quotify, ... The slugs come from lib/projects.ts; the languages
// come from app/[lang]/layout.tsx. All pages are built ahead of time.
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Tab title, SEO text and share card, in the page's language.
export function generateMetadata({ params }: { params: Params }): Metadata {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) return {};
  const lang = isLang(params.lang) ? params.lang : "en";
  const item = dictionaries[lang].projects.items[index];
  return pageMetadata(lang, `/work/${params.slug}`, `${item.name} · ${siteConfig.name}`, item.page.intro);
}

export default function Page({ params }: { params: Params }) {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  return (
    <>
      <Nav />
      <main id="main-content">
        <ProjectPage index={index} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
