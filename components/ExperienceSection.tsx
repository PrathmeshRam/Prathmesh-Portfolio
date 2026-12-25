"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Briefcase,
  ExternalLink,
  Info,
  Maximize2,
  Trophy,
} from "lucide-react";
import {
  EXPERIENCE_TIMELINE,
  type TimelineCategory,
  type TimelineEntry,
} from "@/data/portfolio";
import { CertificateModal } from "./CertificateModal";
import { SectionHeading } from "./SectionHeading";

type TimelineFilter = "All" | TimelineCategory;

const FILTERS: TimelineFilter[] = [
  "All",
  "Experience",
  "Hackathon",
  "Certification",
];

function CategoryIcon({ category }: { category: TimelineCategory }) {
  switch (category) {
    case "Experience":
      return <Briefcase className="h-4 w-4" aria-hidden="true" />;
    case "Hackathon":
      return <Trophy className="h-4 w-4" aria-hidden="true" />;
    case "Certification":
      return <BadgeCheck className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<TimelineFilter>("All");
  const [activeCertificate, setActiveCertificate] =
    useState<TimelineEntry | null>(null);

  const hasSamples = EXPERIENCE_TIMELINE.some((item) => item.isSample);

  const items = useMemo(() => {
    if (filter === "All") return EXPERIENCE_TIMELINE;
    return EXPERIENCE_TIMELINE.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-y border-border bg-surface-muted/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Experience & Achievements"
            title="Timeline of experience, hackathons & certifications."
            description="Structured chronologically so recruiters and collaborators can scan milestones in seconds."
          />

          <div
            role="tablist"
            aria-label="Filter timeline entries"
            className="flex flex-wrap gap-1.5"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? "border-accent/40 bg-accent-soft text-accent-ink"
                      : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {hasSamples ? (
          <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-signal/30 bg-signal/5 px-4 py-3 text-sm text-ink-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
            <p>
              Timeline entries below are sample templates. Replace them with your
              actual experience, hackathon results, and certificates inside{" "}
              <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                data/portfolio.ts
              </code>
              .
            </p>
          </div>
        ) : null}

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border-strong bg-surface/60 px-6 py-10 text-center">
            <p className="text-sm font-medium text-ink">
              No {filter.toLowerCase()} entries added yet.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Select another tab to view hackathons and certifications.
            </p>
          </div>
        ) : (
          <ol className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-border sm:before:left-6">
            {items.map((entry, index) => {
              const certSrc = entry.certificateImageSrc?.trim() || null;

              return (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Timeline node */}
                  <span className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-surface text-accent-ink shadow-xs sm:h-12 sm:w-12">
                    <CategoryIcon category={entry.category} />
                  </span>

                  <div className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong sm:p-6">
                    <div
                      className={
                        certSrc
                          ? "grid gap-5 md:grid-cols-12 md:items-center"
                          : ""
                      }
                    >
                      <div className={certSrc ? "md:col-span-8" : ""}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-accent/25 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent-ink">
                              {entry.category}
                            </span>
                            {entry.isSample ? (
                              <span className="rounded-full border border-signal/35 bg-signal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
                                Sample
                              </span>
                            ) : null}
                          </div>
                          <span className="font-mono text-xs text-ink-subtle">
                            {entry.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-semibold text-ink sm:text-xl">
                          {entry.title}
                        </h3>

                        <p className="mt-0.5 text-sm font-medium text-ink-muted">
                          {entry.organization}
                          {entry.location ? (
                            <span className="font-normal text-ink-subtle">
                              {" "}
                              · {entry.location}
                            </span>
                          ) : null}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          {entry.summary}
                        </p>

                        {entry.highlights.length > 0 ? (
                          <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
                            {entry.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          {certSrc ? (
                            <button
                              type="button"
                              onClick={() => setActiveCertificate(entry)}
                              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                              <Maximize2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              View Certificate
                            </button>
                          ) : null}

                          {entry.credentialUrl ? (
                            <a
                              href={entry.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline"
                            >
                              View Credential
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      </div>

                      {certSrc ? (
                        <div className="md:col-span-4">
                          <button
                            type="button"
                            onClick={() => setActiveCertificate(entry)}
                            aria-label={`Preview certificate for ${entry.title}`}
                            className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-border-strong bg-surface-muted transition-colors hover:border-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <Image
                              src={certSrc}
                              alt={
                                entry.certificateImageAlt ||
                                `${entry.title} certificate preview`
                              }
                              fill
                              sizes="(max-width: 768px) 100vw, 320px"
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-slate-950/55 via-transparent to-transparent p-2.5 opacity-85 transition-opacity group-hover:opacity-100"
                            >
                              <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-slate-950/75 px-2 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
                                <Maximize2 className="h-3 w-3" />
                                Preview
                              </span>
                            </div>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>

      <CertificateModal
        entry={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
