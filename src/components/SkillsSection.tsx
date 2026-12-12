import type { Dictionary } from "@/lib/i18n";

interface SkillsSectionProps {
  dict: Dictionary;
}

const featuredSkills = [
  { name: "Next.js", badge: "N" },
  { name: "PHP", badge: "PHP" },
  { name: "Laravel", badge: "LV" },
  { name: "Python", badge: "PY" },
  { name: "TypeScript", badge: "TS" },
  { name: "React.js", badge: "Re" },
  { name: "Tailwind CSS", badge: "TW" },
  { name: "SQL / MySQL", badge: "SQL" },
  { name: "Data Analysis", badge: "DA" },
];

export function SkillsSection({ dict }: SkillsSectionProps) {
  return (
    <section id="skills" className="border-t border-border-subtle/60 bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {dict.skills.title}
        </h2>

        <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {featuredSkills.map((skill) => (
            <li
              key={skill.name}
              className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-cream-muted/70 px-3 py-5 text-center transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:bg-cream"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-cream font-mono text-xs font-bold text-ink">
                {skill.badge}
              </span>
              <span className="mt-3 text-xs font-semibold text-ink">
                {skill.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
