"use client";

import { usePathname } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";

// WHATSAPP — the main way clients reach Amine. Most visitors are not
// technical, and WhatsApp is the app they already use every day.
//
// <WhatsAppButton> is one link used in several places: the hero, the nav, the
// contact section and the floating phone button (WhatsAppFloat.tsx).
// It opens a chat with the number from lib/siteConfig.ts, with a short message
// already typed (in the visitor's language), so they only need to press send.
//
// If no number is set, the same link scrolls to the contact section instead.

// The flat WhatsApp logo. It uses `currentColor`, so it takes the text color
// of the button it sits in (no brand green, it keeps the site's palette).
// `aria-hidden` because the button text already says "WhatsApp".
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.42 9.42 0 0 1-1.44-5.03c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.44-9.44 9.44zm8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.8.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.66L.6 23.6l6.03-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}

// True when a WhatsApp number is set in lib/siteConfig.ts.
export const hasWhatsApp = siteConfig.whatsapp !== "";

type Props = {
  className?: string;
  // Screen-reader name. Only needed when the button shows no text
  // (the round floating button).
  ariaLabel?: string;
  // First message to type in the chat. Default: the general contact message,
  // or a message that names the project on a project page.
  message?: string;
  children: React.ReactNode;
};

export default function WhatsAppButton({ className, ariaLabel, message, children }: Props) {
  const { lang, t } = useLanguage();
  const path = usePathname();

  // On a project page (/work/<slug>, /fr/work/<slug>...) name that project.
  // Only the end of the path is checked: the server may see /en/work/<slug>.
  const index = PROJECTS.findIndex((p) => path.endsWith(`/work/${p.slug}`));
  const defaultMessage =
    index === -1
      ? t.contact.whatsappMessage
      : t.projects.page.askMessage.replace("{name}", t.projects.items[index].name);

  // No number: behave like a normal "go to the contact section" link.
  if (!hasWhatsApp) {
    return (
      <a href={localePath(lang, "/#contact")} className={className} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  // wa.me is WhatsApp's official link format. `?text=` fills in the first
  // message. encodeURIComponent makes spaces, accents and Arabic letters safe
  // to put in a URL.
  const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    message ?? defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
