import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Proof from "@/components/Proof";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// The home page. Each section is its own component, composed here in the
// order they appear. To reorder sections, move the lines below (and keep
// `nav` in lib/siteConfig.ts in the same order).
// Each project also has its own page: app/work/[slug]/page.tsx.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Services />
        <Work />
        <Process />
        <Proof />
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
