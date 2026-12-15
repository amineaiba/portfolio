"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// SERVICES — the main offer as one wide card, the other two below it.
// The scenes are drawn on purpose (type, bars, outlines), not app
// screenshots, so they don't repeat the pictures in Work.

// AI assistants: "hello" in the three languages my assistants speak.
// They fade in one by one the first time the card is on screen.
function HelloScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("on");
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="hello play grid w-full gap-1 font-serif leading-[1.05]">
      <span className="hello-word justify-self-start text-[44px] md:text-[56px]" dir="ltr">Salam</span>
      <span className="hello-word justify-self-center text-[34px] italic text-ink-soft md:text-[44px]" dir="ltr">Bonjour</span>
      <span className="hello-word justify-self-end text-[42px] md:text-[54px]" style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">مرحبا</span>
    </div>
  );
}

// AI automations: one inbox sorted into three piles.
function SortScene() {
  const { t } = useLanguage();
  const piles = [21, 9, 7];
  return (
    <div aria-hidden className="grid w-full max-w-[300px] gap-3">
      <p className="flex items-baseline gap-2">
        <span className="font-serif text-[34px] leading-none">37</span>
        <span className="text-[14px] text-muted">{t.services.inbox}</span>
      </p>
      {piles.map((n, i) => (
        <div key={i} className="grid grid-cols-[96px_1fr_24px] items-center gap-3 text-[13px]">
          <span className="text-ink-soft">{t.services.sorted[i]}</span>
          <span className="h-2 rounded-full bg-line">
            <span className="block h-full rounded-full bg-ink" style={{ width: `${(n / 21) * 100}%` }} />
          </span>
          <span className="text-end tabular-nums text-muted">{n}</span>
        </div>
      ))}
    </div>
  );
}

// Apps: the outline of a phone next to a browser window.
function AppScene() {
  return (
    <div aria-hidden dir="ltr" className="flex items-end gap-3">
      <div className="sketch h-[112px] w-[190px] rounded-lg">
        <div className="flex gap-1 border-b border-[var(--ink-soft)] px-2 py-1.5">
          <i className="h-1.5 w-1.5 rounded-full border border-[var(--ink-soft)]" />
          <i className="h-1.5 w-1.5 rounded-full border border-[var(--ink-soft)]" />
        </div>
        <div className="grid grid-cols-[40px_1fr] gap-2 p-2">
          <span className="sketch-fill h-[66px] rounded" />
          <span className="grid content-start gap-1.5">
            <span className="sketch-fill h-2 w-3/4 rounded" />
            <span className="sketch-fill h-2 rounded" />
            <span className="sketch-fill h-2 w-1/2 rounded" />
          </span>
        </div>
      </div>
      <div className="sketch grid h-[124px] w-[64px] content-start gap-1.5 rounded-[12px] p-2">
        <span className="sketch-fill h-2 w-2/3 rounded" />
        <span className="sketch-fill h-8 rounded" />
        <span className="sketch-fill h-8 rounded" />
        <span className="mt-1 h-3 rounded-full bg-ink" />
      </div>
    </div>
  );
}

const SCENES = [HelloScene, SortScene, AppScene];

export default function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services" number="01" label={t.services.label} title={t.services.heading} wide>
      <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
        {t.services.items.map((item, i) => {
          const Scene = SCENES[i];
          const main = i === 0;
          return (
            <li key={item.title} className={`service ${main ? "md:col-span-2 lg:flex-row" : ""}`}>
              <div className={`service-scene ${main ? "lg:order-2 lg:w-[52%] lg:px-12" : "min-h-[190px]"}`}>
                <Scene />
              </div>
              <div className={main ? "p-6 md:p-8 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:p-12" : "p-5 md:p-6"}>
                <h3 className={main ? "text-[28px] leading-[1.15] md:text-[36px]" : "text-[22px] leading-[1.25]"}>
                  {item.title}
                </h3>
                <p className={`mt-3 text-muted ${main ? "max-w-[44ch] md:text-[18px]" : ""}`}>{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
