import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { dictionaries } from "@/lib/i18n/dictionaries";
import Nav from "@/components/Nav";
import ProjectPage from "@/components/ProjectPage";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// One page per project: /work/ecomassistant, /work/quotify, ...
// The pages are built ahead of time from the slugs in lib/projects.ts.
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Tab title and SEO text. The server does not know the visitor's language,
// so this uses English.
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) return {};
  const item = dictionaries.en.projects.items[index];
  return { title: item.name, description: item.page.intro };
}

export default function Page({ params }: { params: { slug: string } }) {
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
