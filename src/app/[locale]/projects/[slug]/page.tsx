import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getDictionary, isValidLocale, locales } from "@/lib/i18n";

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return {};
  }

  return {
    title: `${project.title[locale]} | Case Study`,
    description: project.summary[locale],
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <article className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href={`/${locale}#projects`}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">&lt;-</span>
          {dict.projects.backToProjects}
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="rounded-full border border-ink bg-orange px-3 py-1 font-semibold uppercase text-ink">
            {project.category}
          </span>
          <span className="text-ink-muted">
            {dict.projects.caseStudy.year}: {project.year}
          </span>
          <span className="text-ink-muted">
            &middot; {dict.projects.caseStudy.role}: {project.role[locale]}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {project.title[locale]}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          {project.summary[locale]}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink bg-ink px-5 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-orange hover:text-ink"
            >
              {dict.projects.liveDemo}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink bg-cream px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-cream-muted"
            >
              {dict.projects.sourceCode}
            </a>
          )}
        </div>

        <div className="mt-12 space-y-10 border-t border-border-subtle pt-10">
          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-hover">
              {dict.projects.caseStudy.problem}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {project.caseStudy.problem[locale]}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-hover">
              {dict.projects.caseStudy.solution}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {project.caseStudy.solution[locale]}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-hover">
              {dict.projects.caseStudy.features}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.caseStudy.features[locale].map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-ink/15 bg-cream-muted px-4 py-3 text-sm text-ink"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-hover">
              {dict.projects.caseStudy.outcome}
            </h2>
            <p className="mt-3 rounded-2xl border border-ink bg-orange-soft p-5 text-base font-medium text-ink">
              {project.caseStudy.outcome[locale]}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-hover">
              {dict.projects.caseStudy.techStack}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-ink/20 bg-cream-muted px-3 py-1.5 font-mono text-xs font-semibold text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
