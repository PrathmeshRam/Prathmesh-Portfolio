interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent-ink ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="rounded border border-accent/30 bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
