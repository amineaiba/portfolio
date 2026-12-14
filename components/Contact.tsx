"use client";

import { useState } from "react";
import Section from "./Section";
import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import WhatsAppButton, { WhatsAppIcon, hasWhatsApp } from "./WhatsAppButton";

// CONTACT — a deep green band.
// Left: the pitch, then WhatsApp FIRST (a big cream button: the main way to
// reach Amine), then the contact details. Right: a working form, for visitors
// who prefer email.
// The form posts to /api/contact (Resend). "status" tracks the submit flow:
// idle -> sending -> sent | error.
// On a phone the two columns stack. On md screens and up they sit side by side.
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stop the browser's default full-page reload
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || c.errorGeneric);
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : c.errorGeneric);
    }
  }

  // Shared input styling (the textarea adds its own height below). Square
  // corners: an input is content, not a button. The resting border is `muted`
  // so the edge is easy to see. The focus classes draw a ring in the focus color
  // (inside the form panel that is `--mark`, see the <form> below) and turn the
  // border into the mark color.
  const inputClass =
    "min-h-[48px] w-full border-[1.5px] border-muted bg-base px-3.5 py-3 text-[17px] font-light text-ink placeholder:text-muted focus:border-mark focus:outline-none focus:ring-[3px] focus:ring-[color:var(--focus)]";
  // Each label sits above its input.
  const labelClass = "grid gap-1.5 text-[15px] font-medium";
  // Details link styling: underline only on hover. `[overflow-wrap:anywhere]`
  // lets a long email wrap instead of pushing the page wider.
  // `min-h-[44px]` makes each link big enough to tap with a thumb.
  const detailLinkClass =
    "inline-flex min-h-[44px] items-center text-lg font-medium no-underline [overflow-wrap:anywhere] hover:underline";

  return (
    <Section id="contact" tone="sea" className="pb-20 pt-[72px] md:py-[104px]">
      {/* Two columns at md: left 1fr, right 1.1fr. gap-10 = 40px, md:gap-16 = 64px. */}
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
        {/* Left: pitch + contact details */}
        <div>
          <h2 className="text-[clamp(2.125rem,5vw,3.5rem)]">{c.heading}</h2>
          <p className="mt-[18px] max-w-[30em] text-[19px] text-on-sea-soft">
            {c.sub}
          </p>

          {/* WhatsApp first: the one cream button on this band ("act now").
              Full width on phones (easy to hit with a thumb), its natural
              width from sm up. Hidden if no number is set: then the form is
              the main way to reach out. */}
          {hasWhatsApp && (
            <div className="mt-8">
              <WhatsAppButton className="btn btn-sun w-full sm:w-auto">
                <WhatsAppIcon />
                {c.whatsappCta}
              </WhatsAppButton>
              <p className="mt-3 max-w-[30em] text-[15px] text-on-sea-soft">
                {c.whatsappNote}
              </p>
            </div>
          )}

          {/* The details: a one-column tile list. Each <li> is one tile.
              Order: WhatsApp, phone, email. */}
          <ul className="tiles tiles-sea mt-8 list-none p-0">
            {/* WhatsApp number: only shown when one is set in lib/siteConfig.ts. */}
            {hasWhatsApp && (
              <li className="grid gap-0.5 bg-sea px-[18px] py-3.5">
                <span className="text-sm text-on-sea-soft">{c.whatsappLabel}</span>
                <WhatsAppButton
                  className={`${detailLinkClass} justify-self-start`}
                >
                  {/* A phone number always reads left to right, even in Arabic. */}
                  <span dir="ltr">+{siteConfig.whatsapp}</span>
                </WhatsAppButton>
              </li>
            )}
            <li className="grid gap-0.5 bg-sea px-[18px] py-3.5">
              <span className="text-sm text-on-sea-soft">{c.phoneLabel}</span>
              {/* A phone number always reads left to right, even in Arabic.
                  `justify-self-start` keeps it at the start side of the tile. */}
              <a
                href={`tel:${siteConfig.phone}`}
                dir="ltr"
                className={`${detailLinkClass} justify-self-start`}
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="grid gap-0.5 bg-sea px-[18px] py-3.5">
              <span className="text-sm text-on-sea-soft">{c.emailLabel}</span>
              <a href={`mailto:${siteConfig.email}`} className={detailLinkClass}>
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Right: the form, inside a square white (dark green at night) panel.
            `[--focus:var(--mark)]` sets the focus ring color inside the panel
            to the mark color: deep green by day, light green at night. The
            ring of the button and of the fields both use it, so it shows on
            the panel. */}
        <form
          onSubmit={handleSubmit}
          className="grid gap-[18px] self-start bg-field px-[22px] pb-5 pt-7 text-ink [--focus:var(--mark)] md:px-10 md:pb-6 md:pt-10"
        >
          {/* Only shown when WhatsApp is the main option above. It tells the
              visitor the form is the second way, for email. */}
          {hasWhatsApp && (
            <p className="text-lg font-medium">{c.formIntro}</p>
          )}
          <label className={labelClass}>
            {c.formName}
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={c.phName}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            {c.formEmail}
            <input
              name="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              required
              value={form.email}
              onChange={handleChange}
              placeholder={c.phEmail}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            {c.formMessage}
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder={c.phMessage}
              className={`${inputClass} min-h-[140px] resize-y`}
            />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-cta w-full"
          >
            {status === "sending" ? c.sending : c.send}
          </button>

          {/* Status line. role="status" + aria-live="polite" make screen readers
              read the message when it appears. The min height keeps the form
              from jumping when the text shows up. */}
          <p
            role="status"
            aria-live="polite"
            className={`-mt-2 min-h-[1.4em] text-[15px] ${
              status === "error" ? "text-danger" : "text-ink"
            }`}
          >
            {status === "sent" && c.sent}
            {status === "error" && error}
          </p>
        </form>
      </div>
    </Section>
  );
}
