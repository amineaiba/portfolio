"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// FAQ — short questions that open on click. <details> does the open/close by
// itself, with no JavaScript, and works with the keyboard.
export default function Faq() {
  const { t } = useLanguage();

  return (
    <Section id="faq" title={t.faq.heading}>
      <div className="border-t border-ink">
        {t.faq.items.map((item) => (
          <details key={item.q} className="group border-b border-line">
            <summary className="flex items-center justify-between gap-6 py-5 font-serif text-[20px] leading-[1.3] md:text-[22px]">
              {item.q}
              <span aria-hidden="true" className="text-[28px] font-light leading-none group-open:hidden">+</span>
              <span aria-hidden="true" className="hidden text-[28px] font-light leading-none group-open:inline">−</span>
            </summary>
            <p className="max-w-[60ch] pb-[22px] text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
