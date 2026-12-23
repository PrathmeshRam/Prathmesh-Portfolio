"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "./icons/BrandIcons";
import { SectionHeading } from "./SectionHeading";

export function SocialSection() {
  return (
    <section id="profiles" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Social & Professional Profiles"
          title="Follow my work across platforms."
          description="Every profile URL lives in one central config file (data/portfolio.ts) so updates propagate across the navbar, hero, this section, and footer."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_LINKS.map((social, index) => (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-all hover:border-accent/45 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-muted text-ink transition-colors group-hover:border-accent/35 group-hover:bg-accent-soft group-hover:text-accent-ink">
                  <SocialIcon platform={social.id} className="h-5 w-5" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {social.label}
              </h3>
              <p className="font-mono text-xs text-accent-ink">{social.handle}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {social.description}
              </p>
            </motion.a>
          ))}

          {/* Balanced 6th card routing to Contact */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="group flex h-full flex-col justify-between rounded-2xl border border-accent/35 bg-accent-soft/60 p-5 transition-colors hover:border-accent hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-surface text-accent-ink">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                Prefer Direct Email?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Send a message straight through the validated contact form below
                for internships, collaborations, or technical questions.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink">
              Jump to Contact
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
