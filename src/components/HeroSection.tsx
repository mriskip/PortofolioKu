import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { profile } from "@/data/profile";
import { HeroIllustration } from "./Illustrations";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function HeroSection({ locale, dict }: HeroSectionProps) {
  return (
    <section id="home" className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-6">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold text-ink">
              {dict.hero.greeting}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream-muted px-3 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-orange"
                aria-hidden="true"
              />
              {profile.availability.label[locale]}
            </span>
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
            {profile.firstName}{" "}
            <span className="text-orange">{profile.lastName}</span>
          </h1>

          <p className="mt-3 text-base font-semibold text-ink">
            {dict.hero.role}
          </p>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            {dict.hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={`/${locale}#projects`}
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>{dict.hero.primaryCta}</span>
              <span aria-hidden="true">-&gt;</span>
            </Link>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-ink/25 bg-cream px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-cream-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              <span>{dict.hero.downloadResume}</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4 text-orange-hover"
                aria-hidden="true"
              >
                <path
                  d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13.5H13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex justify-center md:col-span-6 md:justify-end">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
