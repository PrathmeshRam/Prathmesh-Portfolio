import Image from "next/image";
import { UserRound } from "lucide-react";

interface AvatarFrameProps {
  src: string | null;
  alt: string;
  monogram: string;
  label?: string;
  sublabel?: string;
  aspect?: "portrait" | "square";
  preload?: boolean;
  compact?: boolean;
}

export function AvatarFrame({
  src,
  alt,
  monogram,
  label = "Prathmesh Ram Pasupuleti",
  sublabel = "Add photo → public/images/profile.jpg",
  aspect = "portrait",
  preload = false,
  compact = false,
}: AvatarFrameProps) {
  const aspectClass = aspect === "square" ? "aspect-square" : "aspect-[4/5]";

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Subtle offset registration frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-2xl border border-accent/25 bg-accent-soft/40"
      />

      {/* Main frame */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-sm ${aspectClass}`}
      >
        {/* Corner precision ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t-2 border-r-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 z-10 h-3 w-3 border-r-2 border-b-2 border-accent"
        />

        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            sizes="(max-width: 768px) 90vw, 384px"
            className="object-cover object-top"
          />
        ) : (
          <div className="engineering-grid relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--accent-soft),transparent_68%)]"
            />

            {/* Decorative signal ring */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-accent/35 bg-surface/90 shadow-inner sm:h-32 sm:w-32">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-accent/40"
              />
              <span className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {monogram}
              </span>
            </div>

            <div className="relative mt-6 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 font-display text-base font-medium text-ink">
                <UserRound className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                {label}
              </p>
              {!compact ? (
                <p className="font-mono text-[11px] text-ink-subtle">
                  {sublabel}
                </p>
              ) : (
                <p className="font-mono text-[11px] text-ink-subtle">
                  Avatar Slot · data/portfolio.ts
                </p>
              )}
            </div>

            {!compact ? (
              <div
                aria-hidden="true"
                className="relative mt-6 flex w-full max-w-[210px] items-center justify-between border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle"
              >
                <span>CH-01</span>
                <span className="inline-flex items-center gap-1 text-accent-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  DSP · SYS
                </span>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
