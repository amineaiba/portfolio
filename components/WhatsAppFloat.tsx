"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import WhatsAppButton, { WhatsAppIcon, hasWhatsApp } from "./WhatsAppButton";

// FLOATING WHATSAPP BUTTON — phones and small tablets only (hidden from md up).
//
// A round button at the bottom corner, where the thumb already is. It stays
// hidden at the top of the page, because the hero already shows a big
// WhatsApp button there. Once the visitor scrolls past most of the first
// screen, it appears, so the chat is always one tap away.
//
// Position: `end-4` = the right side in English and French, the left side in
// Arabic (RTL). `env(safe-area-inset-bottom)` keeps it above the iPhone home bar.
//
// A soft shadow and a thin border lift it off the page, also on dark areas.
export default function WhatsAppFloat() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the button once the visitor has scrolled 70% of one screen height.
    // Hide it again once the contact block's own WhatsApp button (#contact,
    // or #next on project pages) is on screen.
    function onScroll() {
      const contact = document.getElementById("contact") ?? document.getElementById("next");
      const button = contact?.querySelector('a[href*="wa.me"]') ?? contact;
      const atContact = !!button && button.getBoundingClientRect().top < window.innerHeight;
      setVisible(window.scrollY > window.innerHeight * 0.7 && !atContact);
    }
    onScroll(); // check once on load (the page may open already scrolled)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Not rendered at all while hidden, so it can't be tabbed to by mistake.
  if (!hasWhatsApp || !visible) return null;

  return (
    <div className="fixed end-4 z-40 md:hidden bottom-[calc(1rem+env(safe-area-inset-bottom))]">
      <WhatsAppButton
        ariaLabel={t.hero.ctaPrimary}
        className="btn btn-main h-14 w-14 border-line p-0 shadow-[0_4px_14px_rgb(0_0_0/0.22)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </WhatsAppButton>
    </div>
  );
}
