import type { Dictionary } from "@/lib/i18n";

interface ProcessSectionProps {
  dict: Dictionary;
}

const processIcons = [
  // Discover (Magnifier)
  <svg key="discover" viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
    <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>,
  // Design (Pencil)
  <svg key="design" viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M4 20H8L18.5 9.5C19.3 8.7 19.3 7.3 18.5 6.5L17.5 5.5C16.7 4.7 15.3 4.7 14.5 5.5L4 16V20Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>,
  // Develop (Code)
  <svg key="develop" viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M8 7L3 12L8 17M16 7L21 12L16 17M14 5L10 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Deploy (Rocket)
  <svg key="deploy" viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M12 3C15.5 5.5 17 9.5 17 13L12 16L7 13C7 9.5 8.5 5.5 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M10 19L12 21L14 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Improve (Chart)
  <svg key="improve" viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M4 19H20M6 15L10 11L13.5 13.5L18 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export function ProcessSection({ dict }: ProcessSectionProps) {
  return (
    <section className="border-t border-border-subtle/60 bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {dict.process.title}
        </h2>

        <ol className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {dict.process.steps.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col items-center text-center"
            >
              {index < dict.process.steps.length - 1 && (
                <span
                  className="hidden h-px w-[calc(100%-3rem)] border-t border-dashed border-ink/20 lg:absolute lg:left-[calc(50%+2rem)] lg:top-7 lg:block"
                  aria-hidden="true"
                />
              )}

              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange-soft text-ink">
                {processIcons[index % processIcons.length]}
              </span>

              <span className="mt-4 font-mono text-xs font-bold text-orange-hover">
                {step.number}
              </span>
              <h3 className="mt-1 text-sm font-bold text-ink">{step.title}</h3>
              <p className="mt-1 max-w-[160px] text-xs leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
