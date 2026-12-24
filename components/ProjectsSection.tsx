"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Info } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { GitHubIcon } from "./icons/BrandIcons";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

type FilterOption = "All" | ProjectCategory;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const hasSampleProjects = PROJECTS.some((project) => project.isSample);

  const filterOptions = useMemo<FilterOption[]>(() => {
    const categories = Array.from(
      new Set(PROJECTS.map((project) => project.category))
    );
    return categories.length > 1 ? ["All", ...categories] : [];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All" || filterOptions.length === 0) {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory, filterOptions.length]);

  const isSingleCard = filteredProjects.length === 1;

  return (
    <section id="projects" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Selected engineering builds & case studies."
            description="Every card captures the problem solved, my direct contribution, tech stack, and key highlights. Click any project for the full breakdown."
          />

          {/* Category filter pills — only shown when multiple categories exist */}
          {filterOptions.length > 1 ? (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface-muted/70 p-1.5"
            >
              {filterOptions.map((option) => {
                const isActive = selectedCategory === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(option)}
                    className={`relative cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm ${
                      isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-border bg-surface shadow-xs"
                      />
                    ) : null}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {hasSampleProjects ? (
          <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-signal/30 bg-signal/5 px-4 py-3 text-sm text-ink-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
            <p>
              Placeholder showcase entries are currently loaded for preview.
              Replace them with your real projects in{" "}
              <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                data/portfolio.ts
              </code>{" "}
              and set <code className="font-mono text-xs text-ink">isSample: false</code>{" "}
              to remove this banner automatically.
            </p>
          </div>
        ) : null}

        <div
          className={`mt-10 grid gap-6 ${
            isSingleCard ? "mx-auto max-w-2xl" : "md:grid-cols-2"
          }`}
        >
          {filteredProjects.map((project, index) => {
            const githubUrl = project.githubUrl?.trim() || null;
            const demoUrl = project.demoUrl?.trim() || null;
            const visibleStack = project.techStack.slice(0, 6);
            const extraCount = project.techStack.length - visibleStack.length;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/45 hover:shadow-md"
              >
                {/* Visual slot */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open details for ${project.title}`}
                  className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-border bg-slate-950 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes={
                      isSingleCard
                        ? "(max-width: 768px) 100vw, 672px"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                  />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-md border border-white/15 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-300 backdrop-blur-xs">
                      {project.category} · {project.year}
                    </span>
                    {project.isSample ? (
                      <span className="rounded-full border border-amber-400/40 bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300 backdrop-blur-xs">
                        Sample
                      </span>
                    ) : null}
                  </div>
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.tagline}
                  </p>

                  {/* Problem & Contribution preview */}
                  <div className="mt-4 space-y-2.5 rounded-xl border border-border bg-surface-muted/50 p-3.5 text-xs leading-relaxed text-ink-muted">
                    <p>
                      <span className="font-mono font-semibold uppercase tracking-wider text-accent-ink">
                        Problem:{" "}
                      </span>
                      {project.problemSolved}
                    </p>
                    <p>
                      <span className="font-mono font-semibold uppercase tracking-wider text-accent-ink">
                        Role:{" "}
                      </span>
                      {project.contribution}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraCount > 0 ? (
                      <span className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-ink-subtle">
                        +{extraCount}
                      </span>
                    ) : null}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-[#061210]"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {githubUrl ? (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 text-xs font-medium text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : null}

                    {demoUrl ? (
                      <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-accent-ink transition-colors hover:border-accent/50 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
