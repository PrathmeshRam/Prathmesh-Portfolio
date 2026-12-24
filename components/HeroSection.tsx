"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { AvatarFrame } from "./AvatarFrame";
import { SocialIcon } from "./icons/BrandIcons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Subtle engineering grid + radial tint */}
      <div
        aria-hidden="true"
        className="engineering-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_75%_25%,var(--accent-soft),transparent_70%)] opacity-80"
      />

      {/* Restrained DSP waveform line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 w-full opacity-[0.22] dark:opacity-[0.28]"
      >
        <path
          d="M0 95 Q 75 20, 150 95 T 300 95 T 450 95 T 600 95 T 750 95 T 900 95 T 1050 95 T 1200 95"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <path
          d="M0 105 Q 45 60, 90 105 T 180 105 T 270 105 T 360 105 T 450 105 T 540 105 T 630 105 T 720 105 T 810 105 T 900 105 T 990 105 T 1080 105 T 1170 105 T 1260 105"
          fill="none"
          stroke="var(--ink-subtle)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.55"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 font-mono text-xs text-ink-muted shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {PROFILE.availabilityLabel}
            </div>

            {/* Name */}
            <h1 className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance text-ink sm:text-4xl lg:text-[2.5rem] xl:text-[2.85rem]">
              {PROFILE.name}
            </h1>

            {/* Target role / headline */}
            <p className="mt-3 font-display text-lg font-medium text-accent-ink sm:text-xl">
              {PROFILE.roleHeadline}
            </p>

            {/* Compact discipline pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.headlineTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Intro */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
              {PROFILE.intro}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-[#061210]"
              >
                View My Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Mail className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                Contact Me
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Prathmesh-Ram-Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface/80 px-4 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                Profiles
              </span>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label} · ${social.handle}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <SocialIcon platform={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right column: Avatar slot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <AvatarFrame
              src={PROFILE.avatarSrc}
              alt={PROFILE.avatarAlt}
              monogram={PROFILE.monogram}
              label={PROFILE.name}
              preload
            />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="mt-14 hidden justify-center lg:flex">
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle transition-colors hover:border-accent/40 hover:text-accent-ink"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
