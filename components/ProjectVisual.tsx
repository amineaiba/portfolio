"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// The picture of a project, on its card and on its page. It sits in the warm
// `.visual` box (see globals.css). Four kinds (see `visual` in lib/projects.ts):
//   chat     = a WhatsApp chat; messages fade in one by one when it is on screen
//   booking  = a booking card + a live chat card (made with HTML, no screenshot)
//   browser  = a real screenshot in a browser frame
//   transfer = a transfer code + the transfer steps (made with HTML)
//
// The pictures look like phone or app screens, so they stay left-to-right
// (dir="ltr") even when the page is in Arabic.
export default function ProjectVisual({
  project,
  name,
  className = "",
}: {
  project: Project;
  name: string; // project name, for the screenshot's alt text
  className?: string;
}) {
  const bleed = project.visual === "browser" ? "visual-bleed" : "";
  const dark = project.visual === "chat" ? "visual-dark" : "";

  return (
    <div className={`visual ${bleed} ${dark} ${className}`} dir="ltr">
      {project.visual === "chat" && <Chat />}
      {project.visual === "booking" && <Booking />}
      {project.visual === "transfer" && <Transfer />}
      {project.visual === "browser" && project.cardShot && (
        <div className="browser zoom">
          <div className="browser-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Image
            src={project.cardShot.src}
            alt={name}
            width={project.cardShot.width}
            height={project.cardShot.height}
            sizes="(min-width: 768px) 560px, 100vw"
            className="h-auto w-full"
          />
        </div>
      )}
    </div>
  );
}

// An example chat in Derja (the messages are the same in every language,
// because the customer writes in Derja).
function Chat() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  // Add the `on` class once the chat is on screen: the CSS then fades the
  // messages in one by one. The first
  // two are always there, so the box never looks empty. It plays once.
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
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="chat play zoom" role="img" aria-label={t.visuals.chatLabel}>
      <div className="flex items-center gap-2 border-b border-line px-0.5 pb-2 text-[13px] font-semibold">
        <i
          aria-hidden="true"
          className="grid h-6 w-6 place-items-center rounded-full text-[11px] not-italic text-white"
          style={{ background: "var(--wa)" }}
        >
          S
        </i>
        {t.visuals.shopAssistant}
        <small className="ms-auto font-normal text-muted">WhatsApp</small>
      </div>
      <p className="msg">nheb Nike wa7da</p>
      <p className="msg msg-me">Nike Air Max, 12 000 DA. Men ayya wilaya?</p>
      <p className="msg">Oran, Es Senia, cité 200 logements</p>
      <p className="msg msg-me">1 × Nike Air Max + livraison 600 DA = 12 600 DA. Nconfirmiw?</p>
      <p className="msg">ih s7i7</p>
      <p className="msg msg-sys">{t.visuals.orderConfirmed}</p>
    </div>
  );
}

// My Accountant: a confirmed booking and a live chat.
function Booking() {
  const { t } = useLanguage();
  const v = t.visuals;

  return (
    <div className="zoom grid w-full max-w-[360px] gap-3" aria-hidden="true">
      <div className="tile">
        <div className="font-semibold">{v.bookingTitle}</div>
        <div className="text-[13px] text-muted">{v.bookingWho}</div>
        <p className="mt-2">
          <span className="pill pill-ok">{v.confirmed}</span>
        </p>
      </div>
      <div className="tile">
        <div className="text-[13px] text-muted">
          {v.chatWith} · <span style={{ color: "var(--wa)" }}>{v.online}</span>
        </div>
        <p className="mt-1.5">{v.chatLine}</p>
        <p className="mt-1.5 text-[13px] text-muted">
          {v.typing}{" "}
          <span className="dots inline-flex gap-[3px] align-middle">
            <i />
            <i />
            <i />
          </span>
        </p>
      </div>
    </div>
  );
}

// Foton: a transfer code and the steps a transfer goes through.
function Transfer() {
  const { t } = useLanguage();
  const v = t.visuals;

  return (
    <div className="zoom grid w-full max-w-[360px] gap-3" aria-hidden="true">
      <div className="tile">
        <div className="text-[13px] text-muted">{v.codeLabel}</div>
        <div className="my-1.5 font-mono text-[22px] font-semibold tracking-[0.08em]">4831 2207 59</div>
        <div className="text-[13px] text-muted">{v.codeTo}</div>
      </div>
      <div className="tile grid gap-2">
        <div className="flex items-center gap-2">
          <span className="pill">{v.sent}</span>
          <span className="text-muted">&rarr;</span>
          <span className="pill pill-ok">{v.claimed}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-muted">{v.or}</span>
          <span className="pill pill-warn">{v.expired}</span>
          <span className="text-muted">&rarr;</span>
          <span className="pill">{v.refunded}</span>
        </div>
      </div>
    </div>
  );
}
