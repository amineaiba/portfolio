import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// The whole site is a single page. Each section is its own component,
// composed here in the order they appear. To reorder sections, move the
// lines below (and keep `nav` in lib/siteConfig.ts in the same order).
//
// One layout rule to remember: Services must stay right after Hero. The hero
// arch stands on top of the deep green Services band, like a door opening
// onto it.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {/* Round WhatsApp button, phones only, shows after scrolling. */}
      <WhatsAppFloat />
    </>
  );
}
