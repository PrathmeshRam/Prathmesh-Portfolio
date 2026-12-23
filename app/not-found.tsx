import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="engineering-grid flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
        The page you requested does not exist or may have been moved. Return to
        the main portfolio page to explore projects and contact details.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:text-[#061210]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Portfolio
      </Link>
    </main>
  );
}
