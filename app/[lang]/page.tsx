import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { isLang, localePath, type Lang } from "@/lib/i18n/languages";
import { pageMetadata } from "@/lib/seo";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// The home page. Each section is its own component, composed here in the
// order they appear. To reorder sections, move the lines below (and keep
// `nav` in lib/siteConfig.ts in the same order).
// Each project also has its own page: app/[lang]/work/[slug]/page.tsx.

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = isLang(params.lang) ? params.lang : "en";
  const t = dictionaries[lang];
  return pageMetadata(lang, "/", t.seo.title, t.seo.description);
}

// Structured data for Google: who I am (Person) and what I sell
// (ProfessionalService). See https://schema.org.
function jsonLd(lang: Lang) {
  const url = siteConfig.url + localePath(lang, "/");
  const sameAs = Object.values(siteConfig.links).filter(Boolean);
  const t = dictionaries[lang];
  // Reuse the role from seo.title ("Amine Aiba · Software and AI engineer")
  // so the job title stays in the page's language without duplicating text.
  const jobTitle = t.seo.title.split(" · ")[1] ?? t.seo.title;
  const address = {
    "@type": "PostalAddress",
    addressLocality: "Algiers",
    addressCountry: "DZ",
  };
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.name,
      jobTitle,
      url,
      sameAs,
      address,
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteConfig.name,
      description: t.seo.description,
      url,
      areaServed: ["Algeria", "France"],
      address,
      ...(siteConfig.email && { email: siteConfig.email }),
      ...(siteConfig.whatsapp && { telephone: `+${siteConfig.whatsapp}` }),
    },
  ];
  // Escape "<" so the text can never close the <script> tag early.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Home({ params }: { params: { lang: string } }) {
  const lang = isLang(params.lang) ? params.lang : "en";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
      <Nav />
      <main id="main-content">
        <Hero />
        <Services />
        <Work />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {/* Round WhatsApp button, phones only, shows after scrolling. */}
      <WhatsAppFloat />
    </>
  );
}
