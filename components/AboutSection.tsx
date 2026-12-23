"use client";

import { motion } from "framer-motion";
import { Cpu, GraduationCap, Sparkles, Target } from "lucide-react";
import {
  ABOUT_CARDS,
  ABOUT_QUICK_FACTS,
  PROFILE,
  type AboutCard,
} from "@/data/portfolio";
import { AvatarFrame } from "./AvatarFrame";
import { SectionHeading } from "./SectionHeading";

function CardIcon({ type }: { type: AboutCard["icon"] }) {
  switch (type) {
    case "education":
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case "interests":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "specializations":
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case "goals":
      return <Target className="h-5 w-5" aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering across systems, signals, and software."
          description="Concise snapshot of my academic foundation, technical curiosity, core strengths, and the kind of engineering work I am excited to build next."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Visual / avatar slot + quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 lg:col-span-4"
          >
            <AvatarFrame
              src={PROFILE.avatarSrc}
              alt={PROFILE.avatarAlt}
              monogram={PROFILE.monogram}
              label={PROFILE.name}
              aspect="square"
              compact
            />

            <dl className="grid grid-cols-2 gap-3">
              {ABOUT_QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-border bg-surface p-3.5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* 4 scannable cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {ABOUT_CARDS.map((card, index) => (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-ink">
                    <CardIcon type={card.icon} />
                  </div>
                  {card.isSample ? (
                    <span className="rounded-full border border-signal/35 bg-signal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
                      Sample
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {card.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-ink-muted">
                  {card.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
