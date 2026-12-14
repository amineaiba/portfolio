"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import WhatsAppButton, { WhatsAppIcon, hasWhatsApp } from "./WhatsAppButton";

// Sticky top bar: name, section links, language + theme controls, and the
// WhatsApp button (the main action of the whole site).
//
// On md screens and up, the WhatsApp button is always in the bar.
// On phones it is hidden from the bar, because the phone already has two
// WhatsApp buttons: the big one in the hero, and the round floating one at
// the bottom (WhatsAppFloat.tsx) that appears when you scroll. One button on
// screen at a time is clearer than three.
// If no WhatsApp number is set, the floating button does not exist, so the
// bar button stays visible on phones too (and scrolls to the contact form).
//
// The section links only show on wide screens (xl = 1280px and up), where
// they fit on one line in all three languages. Below that, the page is one
// simple scroll, so there is no hamburger menu to open.
export default function Nav() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base">
      <nav
        aria-label="Main"
        className="wrap flex min-h-[68px] items-center gap-3 sm:gap-4"
      >
        {/* Name + role. `me-auto` pushes everything else to the far side. */}
        <a
          href="#top"
          className="me-auto whitespace-nowrap py-2 text-ink no-underline"
        >
          <span className="block text-[19px] font-semibold leading-tight">
            {siteConfig.name}
          </span>
          <span className="hidden text-[13px] leading-tight text-muted sm:block">
            {t.roleShort}
          </span>
        </a>

        {/* Section links — wide screens only. */}
        <div className="hidden gap-1 xl:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2.5 text-[15px] font-normal text-muted no-underline transition-colors duration-150 hover:bg-shade hover:text-ink"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </div>

        <LanguageSwitcher />
        {/* On very small phones (under 360px wide) there is no room for
            every control. The theme button is the least needed one, so it
            hides there. */}
        <div className="max-[359px]:hidden">
          <ThemeToggle />
        </div>

        <WhatsAppButton
          className={`btn btn-cta btn-sm shrink-0 ${
            hasWhatsApp ? "max-md:hidden" : ""
          }`}
        >
          {hasWhatsApp && <WhatsAppIcon className="h-[18px] w-[18px]" />}
          {hasWhatsApp ? t.nav.whatsapp : t.nav.contact}
        </WhatsAppButton>
      </nav>
    </header>
  );
}
