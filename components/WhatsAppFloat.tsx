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
// No shadow (design rule). Instead it has a cream border, so it stays visible
// on the off-white page AND on the green bands. `surface-sea` makes its
// keyboard focus ring cream, so the ring also shows over the green bands.
export default function WhatsAppFloat() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the button once the visitor has scrolled 70% of one screen height.
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    }
    onScroll(); // check once on load (the page may open already scrolled)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Not rendered at all while hidden, so it can't be tabbed to by mistake.
  if (!hasWhatsApp || !visible) return null;

  return (
    <div className="surface-sea fixed end-4 z-40 md:hidden bottom-[calc(1rem+env(safe-area-inset-bottom))]">
      <WhatsAppButton
        ariaLabel={t.hero.ctaPrimary}
        className="btn btn-cta h-14 w-14 border-sun p-0"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </WhatsAppButton>
    </div>
  );
}
