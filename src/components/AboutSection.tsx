import type { Dictionary } from "@/lib/i18n";
import { AboutIllustration } from "./Illustrations";

interface AboutSectionProps {
  dict: Dictionary;
}

const traitIcons = [
  // Lightbulb (Problem Solver)
  <svg key="bulb" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M10 3C7.2 3 5 5.2 5 8C5 9.8 6 11.4 7.5 12.2V14H12.5V12.2C14 11.4 15 9.8 15 8C15 5.2 12.8 3 10 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M8 16.5H12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  // Target (Detail Oriented)
  <svg key="target" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
  </svg>,
  // Code (Clean Code)
  <svg key="code" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M7 6L3 10L7 14M13 6L17 10L13 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Book (Always Learning)
  <svg key="book" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M3.5 4.5H8.5C9.3 4.5 10 5.2 10 6V16C10 15.2 9.3 14.5 8.5 14.5H3.5V4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M16.5 4.5H11.5C10.7 4.5 10 5.2 10 6V16C10 15.2 10.7 14.5 11.5 14.5H16.5V4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>,
  // Users (Team Player)
  <svg key="users" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <circle cx="8" cy="7" r="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3 16C3 13.5 5.2 12 8 12C10.8 12 13 13.5 13 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M13.5 5.5C14.9 5.8 16 7 16 8.5C16 9.8 15.1 10.9 13.9 11.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  // Spark (Curious Mind)
  <svg key="spark" viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M10 2.5L11.8 7.6L17 9.5L11.8 11.4L10 16.5L8.2 11.4L3 9.5L8.2 7.6L10 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>,
];

export function AboutSection({ dict }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-border-subtle/60 bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-12 md:py-20">
        <div className="flex justify-center md:col-span-5 md:justify-start">
          <AboutIllustration />
        </div>

        <div className="md:col-span-7">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.about.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {dict.about.summary}
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            {dict.about.traits.map((trait, index) => (
              <li
                key={trait}
                className="flex items-center gap-2.5 text-xs font-semibold text-ink sm:text-sm"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-soft text-orange-hover">
                  {traitIcons[index % traitIcons.length]}
                </span>
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
