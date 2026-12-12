import type { Dictionary, Locale } from "@/lib/i18n";
import type { Certification, ExperienceItem } from "@/data/types";

interface ExperienceSectionProps {
  locale: Locale;
  dict: Dictionary;
  experiences: ExperienceItem[];
  certifications: Certification[];
}

const expIcons = [
  // Briefcase
  <svg key="briefcase" viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <rect x="3" y="6" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
    <path d="M7.5 6V4.5C7.5 3.7 8.2 3 9 3H11C11.8 3 12.5 3.7 12.5 4.5V6" stroke="currentColor" strokeWidth="1.7" />
  </svg>,
  // Code terminal
  <svg key="terminal" viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
    <path d="M6.5 8.5L8.5 10.5L6.5 12.5M10.5 12.5H13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Academic / User
  <svg key="user" viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <circle cx="10" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.7" />
    <path d="M4.5 16.5C4.5 13.7 7 12 10 12C13 12 15.5 13.7 15.5 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>,
];

export function ExperienceSection({
  locale,
  dict,
  experiences,
  certifications,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t border-border-subtle/60 bg-cream"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {dict.experience.title}
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((item, idx) => (
            <article key={item.id} className="relative flex gap-4">
              <div className="relative flex shrink-0 flex-col items-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange-soft text-ink">
                  {expIcons[idx % expIcons.length]}
                </span>
              </div>

              <div>
                <p className="font-mono text-xs font-semibold text-orange-hover">
                  {item.period[locale]}
                </p>
                <h3 className="mt-1 text-base font-bold text-ink">
                  {item.role[locale]}
                </h3>
                <p className="text-xs font-medium text-ink-muted">
                  {item.organization}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {item.highlights[locale][0]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Certifications & Credentials */}
        <div
          id="certifications"
          className="mt-14 scroll-mt-24 border-t border-border-subtle/70 pt-10"
        >
          <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
            {dict.experience.certHeading}
          </h3>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-cream-muted/60 p-4 transition-colors hover:border-ink/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-ink">
                      {cert.title[locale]}
                    </h4>
                    <span className="shrink-0 font-mono text-xs font-semibold text-orange-hover">
                      {cert.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">{cert.issuer}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-subtle/70 pt-3">
                  {cert.credentialId ? (
                    <span className="truncate font-mono text-[11px] text-ink-muted">
                      {dict.experience.credentialId}: {cert.credentialId}
                    </span>
                  ) : (
                    <span />
                  )}

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 rounded-full bg-orange-soft px-3 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:bg-orange"
                    >
                      {dict.experience.verifyCredential}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
