"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { profile } from "@/data/profile";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLocale: Locale = locale === "en" ? "id" : "en";
  const switchedPath = pathname
    ? pathname.replace(/^\/(en|id)(?=\/|$)/, `/${otherLocale}`)
    : `/${otherLocale}`;

  const navLinks = [
    { href: `/${locale}#home`, label: dict.nav.home },
    { href: `/${locale}#about`, label: dict.nav.about },
    { href: `/${locale}#skills`, label: dict.nav.skills },
    { href: `/${locale}#projects`, label: dict.nav.projects },
    { href: `/${locale}#experience`, label: dict.nav.experience },
    { href: `/${locale}#certifications`, label: dict.nav.certifications },
    { href: `/${locale}#contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href={`/${locale}`}
          className="text-xl font-extrabold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
        >
          <span>{profile.brandMark.replace(".", "")}</span>
          <span className="text-orange">.</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-1 text-sm font-medium transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange ${
                idx === 0
                  ? "text-orange-hover after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-orange"
                  : "text-ink-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label={dict.nav.switchLanguageLabel}
            className="inline-flex rounded-full border border-ink/15 bg-cream-muted p-0.5 font-mono text-xs"
          >
            <Link
              href={locale === "en" ? pathname || "/en" : switchedPath}
              aria-current={locale === "en" ? "page" : undefined}
              className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                locale === "en"
                  ? "bg-ink text-cream"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              EN
            </Link>
            <Link
              href={locale === "id" ? pathname || "/id" : switchedPath}
              aria-current={locale === "id" ? "page" : undefined}
              className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                locale === "id"
                  ? "bg-ink text-cream"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              ID
            </Link>
          </div>

          <Link
            href={`/${locale}#contact`}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-orange hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <span>{dict.nav.letsTalk}</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md border border-ink/20 px-3 py-1.5 font-mono text-xs font-semibold text-ink lg:hidden"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-border-subtle bg-cream px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
            <Link
              href={switchedPath}
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-ink/20 bg-cream-muted px-3 py-1 font-mono text-xs font-semibold text-ink"
            >
              {locale === "en" ? "Switch to ID" : "Ganti ke EN"}
            </Link>
            <Link
              href={`/${locale}#contact`}
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-cream"
            >
              {dict.nav.letsTalk} -&gt;
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
