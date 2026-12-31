"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// Sticky top bar: "AA" mark + name, section links, language + theme controls,
// and the WhatsApp button (the main action of the whole site).
//
// Section links only show on wide screens (lg = 1024px and up). On phones the
// page is one simple scroll, so there is no hamburger menu.
// On phones the WhatsApp button hides from the bar: the hero has a big one,
// and the round floating one (WhatsAppFloat.tsx) appears when you scroll.
export default function Nav() {
  const { lang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base">
      <nav aria-label={t.nav.label} className="wrap flex min-h-[64px] items-center gap-3 md:min-h-[72px]">
        <Link href={localePath(lang, "/")} className="me-auto inline-flex min-h-[44px] items-center gap-3 text-ink no-underline">
          <span
            aria-hidden="true"
            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-ink font-serif text-[15px] italic tracking-[-0.04em]"
          >
            AA
          </span>
          <b className="whitespace-nowrap font-serif text-[21px] font-medium leading-none">
            {siteConfig.name}
          </b>
        </Link>

        <ul className="hidden gap-7 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={localePath(lang, item.href)}
                className="inline-flex min-h-[44px] items-center text-[15.5px] font-medium text-muted no-underline transition-colors hover:text-ink"
              >
                {t.nav[item.key]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center max-sm:-me-2.5 sm:gap-2 lg:ms-6">
          <LanguageSwitcher />
          {/* On very small phones there is no room for every control. */}
          <div className="max-[359px]:hidden">
            <ThemeToggle />
          </div>
          <WhatsAppButton className="btn btn-line btn-sm max-md:hidden">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            {t.nav.whatsapp}
          </WhatsAppButton>
        </div>
      </nav>
    </header>
  );
}
