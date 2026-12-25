"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";

interface CertificateModalProps {
  entry: TimelineEntry | null;
  onClose: () => void;
}

export function CertificateModal({ entry, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!entry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [entry, onClose]);

  const imageSrc = entry?.certificateImageSrc?.trim() || null;

  return (
    <AnimatePresence>
      {entry && imageSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent-ink">
                    {entry.category}
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">
                    {entry.period}
                  </span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="mt-1.5 font-display text-lg font-semibold text-ink sm:text-xl"
                >
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                  {entry.organization}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface-muted/80 text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Full certificate preview */}
            <div className="relative flex-1 overflow-auto bg-slate-950/90 p-3 sm:p-5">
              <div className="relative mx-auto aspect-[4/3] w-full max-h-[70vh]">
                <Image
                  src={imageSrc}
                  alt={
                    entry.certificateImageAlt ||
                    `${entry.title} certificate`
                  }
                  fill
                  sizes="(max-width: 768px) 95vw, 896px"
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
