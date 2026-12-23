import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "./icons/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-base font-semibold text-ink"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-accent/35 bg-accent-soft font-mono text-[11px] font-semibold text-accent-ink">
                {PROFILE.monogram}
              </span>
              {PROFILE.copyrightName}
            </a>
            <p className="mt-1.5 text-xs text-ink-subtle">
              © {year} {PROFILE.copyrightName}. Built with Next.js, TypeScript &
              Tailwind CSS.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-ink-muted transition-colors hover:border-accent/40 hover:text-accent-ink"
              >
                <SocialIcon platform={social.id} className="h-4 w-4" />
              </a>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/40 hover:text-accent-ink"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
