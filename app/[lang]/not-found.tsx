"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// The 404 page, in the visitor's language: a short message and a link home.
export default function NotFound() {
  const { lang, t } = useLanguage();

  return (
    <>
      <Nav />
      <main id="main-content" className="wrap pb-24 pt-16 md:pb-32 md:pt-24">
        <p className="text-[15px] text-muted">404</p>
        <h1 className="mt-2 text-[38px] leading-[1.06] tracking-[-0.025em] sm:text-[48px]">{t.notFound.title}</h1>
        <p className="mt-5 max-w-[56ch] text-[18px] text-muted">{t.notFound.text}</p>
        <Link href={localePath(lang, "/")} className="btn btn-main mt-8">
          {t.notFound.home}
        </Link>
      </main>
      <Footer />
    </>
  );
}
