"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Project, ProjectCategory } from "@/data/types";
import { ProjectMockup } from "./Illustrations";

interface ProjectsSectionProps {
  locale: Locale;
  dict: Dictionary;
  projects: Project[];
}

type FilterOption = "all" | ProjectCategory;

export function ProjectsSection({
  locale,
  dict,
  projects,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filters: { key: FilterOption; label: string }[] = [
    { key: "all", label: dict.projects.filterAll },
    { key: "fullstack", label: dict.projects.filterFullstack },
    { key: "frontend", label: dict.projects.filterFrontend },
    { key: "webapp", label: dict.projects.filterWebApp },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="border-t border-border-subtle/60 bg-cream"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.projects.title}
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-full px-3.5 py-1 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${
                    isActive
                      ? "bg-orange text-ink"
                      : "bg-cream-muted text-ink-muted hover:text-ink"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-cream transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-[0_10px_25px_-12px_rgba(17,17,17,0.18)]"
            >
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className="flex h-44 items-center justify-center bg-orange-soft/65 px-6 transition-colors group-hover:bg-orange-soft"
              >
                <ProjectMockup category={project.category} />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold tracking-tight text-ink group-hover:text-orange-hover">
                      <Link href={`/${locale}/projects/${project.slug}`}>
                        {project.title[locale]}
                      </Link>
                    </h3>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title[locale]} — ${dict.projects.liveDemo}`}
                        className="shrink-0 text-orange-hover transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 11L11 5M11 5H6M11 5V10"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    )}
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {project.summary[locale]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-subtle/70 pt-3">
                  <p className="truncate font-mono text-[11px] text-ink-muted">
                    {project.techStack.slice(0, 3).join(" · ")}
                  </p>

                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="shrink-0 font-mono text-[11px] font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-hover"
                  >
                    {dict.projects.viewCaseStudy}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
