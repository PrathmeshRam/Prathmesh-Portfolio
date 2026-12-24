"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./icons/BrandIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const githubUrl = project?.githubUrl?.trim() || null;
  const demoUrl = project?.demoUrl?.trim() || null;

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-strong bg-surface shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-3 float-right z-20 mr-3 mt-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface/90 text-ink backdrop-blur-sm transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Preview visual */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-slate-950">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-ink">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-ink-subtle">
                  {project.year}
                </span>
                {project.isSample ? (
                  <span className="rounded-full border border-signal/35 bg-signal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
                    Sample Data
                  </span>
                ) : null}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.description}
              </p>

              {/* Problem & Contribution */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface-muted/60 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">
                    Problem Solved
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-muted/60 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">
                    My Contribution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                  Engineering Highlights
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                  Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {githubUrl || demoUrl ? (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View Source on GitHub
                    </a>
                  ) : null}

                  {demoUrl ? (
                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-[#061210]"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
