"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Briefcase,
  ExternalLink,
  Info,
  Trophy,
} from "lucide-react";
import {
  EXPERIENCE_TIMELINE,
  type TimelineCategory,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type TimelineFilter = "All" | TimelineCategory;

const FILTERS: TimelineFilter[] = [
  "All",
  "Experience",
  "Hackathon",
  "Award",
  "Certification",
];

function CategoryIcon({ category }: { category: TimelineCategory }) {
  switch (category) {
    case "Experience":
      return <Briefcase className="h-4 w-4" aria-hidden="true" />;
    case "Hackathon":
      return <Trophy className="h-4 w-4" aria-hidden="true" />;
    case "Award":
      return <Award className="h-4 w-4" aria-hidden="true" />;
    case "Certification":
      return <BadgeCheck className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<TimelineFilter>("All");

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
            title="Timeline of internships, hackathons, awards & certifications."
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

        {/* Vertical timeline */}
        <ol className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-border sm:before:left-6">
          {items.map((entry, index) => (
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
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {entry.credentialUrl ? (
                  <a
                    href={entry.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline"
                  >
                    View Credential
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
