"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import {
  contactFormSchema,
  extractFieldErrors,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { SocialIcon } from "./icons/BrandIcons";
import { SectionHeading } from "./SectionHeading";

type ContactProvider = "api" | "web3forms" | "formspree";
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: "",
};

function resolveProvider(): ContactProvider {
  const raw = (process.env.NEXT_PUBLIC_CONTACT_PROVIDER ?? "api")
    .trim()
    .toLowerCase();
  if (raw === "web3forms" || raw === "formspree") return raw;
  return "api";
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (name !== "botcheck" && fieldErrors[name as keyof ContactFieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");

    const payload = parsed.data;

    // Silent honeypot drop for obvious bot submissions.
    if (payload.botcheck && payload.botcheck.trim().length > 0) {
      setStatus("success");
      setFeedback("Thanks for reaching out—your message has been received.");
      setValues(INITIAL_VALUES);
      return;
    }

    const provider = resolveProvider();

    try {
      if (provider === "web3forms") {
        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
        if (!accessKey) {
          setStatus("error");
          setFeedback(
            "Web3Forms is selected, but NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is missing in your environment variables."
          );
          return;
        }

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: payload.name,
            email: payload.email,
            subject: `[Portfolio] ${payload.subject}`,
            replyto: payload.email,
            message: payload.message,
            from_name: payload.name,
          }),
        });

        const data = (await response.json().catch(() => null)) as {
          success?: boolean;
          message?: string;
          error?: string;
        } | null;

        if (!response.ok || !data?.success) {
          throw new Error(
            data?.error ||
              data?.message ||
              "Could not submit through Web3Forms. Please try again."
          );
        }
      } else if (provider === "formspree") {
        const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim();
        if (!formId) {
          setStatus("error");
          setFeedback(
            "Formspree is selected, but NEXT_PUBLIC_FORMSPREE_FORM_ID is missing in your environment variables."
          );
          return;
        }

        const response = await fetch(`https://formspree.io/f/${formId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
          }),
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(
            data?.error ||
              "Could not submit through Formspree. Please try again."
          );
        }
      } else {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = (await response.json().catch(() => null)) as {
          success?: boolean;
          error?: string;
          fieldErrors?: ContactFieldErrors;
        } | null;

        if (!response.ok || !data?.success) {
          if (data?.fieldErrors) {
            setFieldErrors(data.fieldErrors);
          }
          throw new Error(
            data?.error ||
              "Unable to send your message right now. Please try again later."
          );
        }
      }

      setStatus("success");
      setFeedback(
        "Message sent successfully! Thanks for reaching out—I will get back to you soon."
      );
      setValues(INITIAL_VALUES);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Network error while sending your message. Please try again."
      );
    }
  };

  const inputBaseClass =
    "mt-1.5 block w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-border bg-surface-muted/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title="Let's build something reliable together."
              description="Have an internship opportunity, systems/DSP project idea, or technical question? Send a message—every submission is schema-validated on both client and server."
            />

            <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-ink">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Location
                  </dt>
                  <dd className="font-medium text-ink">{PROFILE.location}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-ink">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Response Time
                  </dt>
                  <dd className="font-medium text-ink">
                    Typically within 24–48 hours
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-ink">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Privacy & Security
                  </dt>
                  <dd className="text-ink-muted">
                    No private API keys or credentials are ever exposed in the
                    browser.
                  </dd>
                </div>
              </div>

              {PROFILE.publicEmail ? (
                <div className="pt-2">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Direct Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${PROFILE.publicEmail}`}
                      className="font-medium text-accent-ink hover:underline"
                    >
                      {PROFILE.publicEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/45 hover:text-accent-ink"
                >
                  <SocialIcon platform={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right form card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
            >
              {/* Hidden anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="botcheck">Leave this field empty</label>
                <input
                  id="botcheck"
                  name="botcheck"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.botcheck ?? ""}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Name <span className="text-accent-ink">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      fieldErrors.name
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-border-strong"
                    }`}
                  />
                  {fieldErrors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email <span className="text-accent-ink">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "contact-email-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      fieldErrors.email
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-border-strong"
                    }`}
                  />
                  {fieldErrors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-ink"
                >
                  Subject <span className="text-accent-ink">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship inquiry, collaboration, or project question"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "contact-subject-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    fieldErrors.subject
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-border-strong"
                  }`}
                />
                {fieldErrors.subject ? (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              {/* Message */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-ink"
                  >
                    Message <span className="text-accent-ink">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    {values.message.length}/3000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share context about your role, project, timeline, or question..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  className={`${inputBaseClass} resize-y ${
                    fieldErrors.message
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-border-strong"
                  }`}
                />
                {fieldErrors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {/* Status banners */}
              {status === "success" && feedback ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-800 dark:text-emerald-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              ) : null}

              {status === "error" && feedback ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              ) : null}

              {/* Submit button */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-ink-subtle">
                  Protected by schema validation & spam honeypot.
                </p>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-[#061210]"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
