"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// SERVICES — the main offer as one big card, the other two beside it.
// Each card opens with a tiny scene of the real output. The scenes are kept
// language-neutral (Derja/French chat, a sheet row, an API line), so they
// need no translation.

function ChatScene({ big }: { big?: boolean }) {
  return (
    <div dir="ltr" className={`chat ${big ? "max-w-[400px] gap-2.5 p-4 text-[15.5px]" : "text-[14px]"}`}>
      <p className="msg">Salam, ch7al livraison l Oran ?</p>
      <p className="msg msg-me">400 DA, 48h. Nconfirmi la commande ?</p>
      <p className="msg">Oui 👍</p>
      <p className="msg-sys">Commande #214 créée</p>
    </div>
  );
}

function SheetScene(_: { big?: boolean }) {
  const rows = [
    ["Devis", "Benali", "ok"],
    ["Commande", "Saidi", "ok"],
    ["Question", "Kaci", "warn"],
  ] as const;
  return (
    <div dir="ltr" className="tile grid overflow-hidden p-0 text-[13px]">
      {rows.map(([kind, name, state]) => (
        <div key={name} className="flex items-center justify-between gap-3 border-b border-line px-3 py-2 last:border-0">
          <span className="font-medium">{name}</span>
          <span className={`pill pill-${state}`}>{kind}</span>
        </div>
      ))}
    </div>
  );
}

function ApiScene(_: { big?: boolean }) {
  return (
    <div dir="ltr" className="tile grid gap-1 px-3 py-2.5 font-mono text-[12.5px] leading-relaxed">
      <p><span className="text-muted">POST</span> /orders <span className="pill pill-ok">201</span></p>
      <p><span className="text-muted">GET</span> /orders/214 <span className="pill pill-ok">200</span></p>
      <p><span className="text-muted">POST</span> /orders <span className="pill pill-warn">409</span></p>
    </div>
  );
}

const SCENES = [ChatScene, SheetScene, ApiScene];

export default function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services" number="01" label={t.services.label} title={t.services.heading} wide>
      <ul className="mt-10 grid gap-4 md:mt-12 md:gap-5 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2">
        {t.services.items.map((item, i) => {
          const Scene = SCENES[i];
          const main = i === 0;
          return (
            <li
              key={item.title}
              className={`service group ${main ? "lg:row-span-2" : ""}`}
            >
              <div className={`service-scene ${main ? "lg:flex-1 lg:py-10" : ""}`}>
                <div className={main ? "w-full max-w-[400px]" : "w-full max-w-[300px]"}>
                  <Scene big={main} />
                </div>
              </div>
              <div className="p-5 md:p-6">
                <h3 className={main ? "text-[26px] leading-[1.2] md:text-[30px]" : "text-[22px] leading-[1.25]"}>
                  {item.title}
                </h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
