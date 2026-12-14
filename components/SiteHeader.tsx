"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeAnchor, homeHref, langSwitchHref, type Locale } from "@/lib/i18n";

const L = {
  fr: {
    nav: [
      { href: homeAnchor("fr", "plateforme"), label: "Vidéo" },
      { href: "/tarifs/", label: "Forfaits" },
      { href: "/appels-ia/", label: "Appels IA" },
      { href: "/sur-mesure/", label: "Sur mesure" },
    ],
    cta: { href: "/diagnostic/", label: "Parlons-en" },
    skip: "Aller au contenu",
    home: "RestoBoom, accueil",
    menu: "Menu",
    close: "Fermer",
    navLabel: "Navigation principale",
    switchLabel: "Switch to English",
  },
  en: {
    nav: [
      { href: homeAnchor("en", "plateforme"), label: "Video" },
      { href: "/en/pricing/", label: "Packages" },
      { href: "/en/ai-calls/", label: "AI calls" },
      { href: "/en/custom/", label: "Custom" },
    ],
    cta: { href: "/en/diagnostic/", label: "Let's talk" },
    skip: "Skip to content",
    home: "RestoBoom, home",
    menu: "Menu",
    close: "Close",
    navLabel: "Main navigation",
    switchLabel: "Passer au français",
  },
} as const;

type HeaderCopy = (typeof L)[Locale];

/** Disclosure state for the phone menu: closes on navigation and on Escape. */
function useMobileMenu(pathname: string) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return { open, toggle: () => setOpen((v) => !v), close: () => setOpen(false) };
}

function LangToggle({ locale, path, label }: { locale: Locale; path: string; label: string }) {
  return (
    <Link href={langSwitchHref({ locale, path })} hrefLang={locale === "fr" ? "en-CA" : "fr-CA"} lang={locale === "fr" ? "en" : "fr"} className="nav-link" data-track="lang_switch">
      {locale === "fr" ? "EN" : "FR"}
      <span className="sr-only"> — {label}</span>
    </Link>
  );
}

/** Forfaits, Appels IA and Sur mesure are pages of their own: mark them current there. Anchors on the home page never are. */
function currentFor(href: string, pathname: string): "page" | undefined {
  return !href.includes("#") && pathname === href ? "page" : undefined;
}

function DesktopNav({ t, pathname, toggle }: { t: HeaderCopy; pathname: string; toggle: React.ReactNode }) {
  return (
    <nav aria-label={t.navLabel} className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {t.nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="nav-link" aria-current={currentFor(item.href, pathname)}>
              {item.label}
            </Link>
          </li>
        ))}
        <li>{toggle}</li>
        <li>
          <Link href={t.cta.href} className="btn btn-primary" data-track="cta_click" data-track-label="header">
            {t.cta.label}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function MobileNav({ t, onNavigate }: { t: HeaderCopy; onNavigate: () => void }) {
  return (
    <nav id="mobile-nav" aria-label={t.navLabel} className="wrap pb-6 lg:hidden">
      <ul className="rounded-3xl bg-surface p-5">
        {t.nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="font-display block py-3 text-2xl font-bold" onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        ))}
        <li className="pt-3">
          <Link href={t.cta.href} className="btn btn-primary w-full" data-track="cta_click" data-track-label="mobile_menu">
            {t.cta.label}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default function SiteHeader({ locale }: { locale: Locale }) {
  const t = L[locale];
  const pathname = usePathname() || homeHref(locale);
  const menu = useMobileMenu(pathname);
  const toggle = <LangToggle locale={locale} path={pathname} label={t.switchLabel} />;
  return (
    <header className="relative z-20 bg-white">
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <div className="wrap flex min-h-[5.5rem] items-center justify-between gap-6 py-4">
        <Link href={homeHref(locale)} className="font-display text-[1.75rem] font-extrabold tracking-[-0.02em] no-underline" aria-label={t.home}>
          RestoBoom
        </Link>
        <DesktopNav t={t} pathname={pathname} toggle={toggle} />
        <div className="flex items-center gap-5 lg:hidden">
          {toggle}
          <button type="button" className="btn btn-outline min-h-11 px-5 py-2 text-base" aria-expanded={menu.open} aria-controls="mobile-nav" onClick={menu.toggle}>
            {menu.open ? t.close : t.menu}
          </button>
        </div>
      </div>
      {menu.open && <MobileNav t={t} onNavigate={menu.close} />}
    </header>
  );
}
