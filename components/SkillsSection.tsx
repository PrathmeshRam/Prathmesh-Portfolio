"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function GroupIcon({ type }: { type: SkillGroup["icon"] }) {
  switch (type) {
    case "languages":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "frameworks":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "databases":
      return <Database className="h-5 w-5" aria-hidden="true" />;
    case "tools":
      return <Wrench className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-y border-border bg-surface-muted/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills & Technologies"
          title="Tools I reach for when building and profiling."
          description="Grouped by layer—from C/C++ and signal-processing math up through databases, web frameworks, and developer tooling. Edit anytime in data/portfolio.ts."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-ink">
                    <GroupIcon type={group.icon} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {group.category}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      {group.skills.length} items
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {group.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted/80 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-accent/40"
                  >
                    <span>{skill.name}</span>
                    {skill.focus ? (
                      <span className="font-mono text-[10px] font-normal text-ink-subtle">
                        {skill.focus}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
