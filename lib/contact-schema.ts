import { z } from "zod";

/**
 * Shared validation schema used identically on both the client Contact Form
 * and the server-side `/api/contact` route handler.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your name (at least 2 characters)." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Please enter your email address." })
    .max(160, { error: "Email address is too long." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  subject: z
    .string()
    .trim()
    .min(3, { error: "Subject must be at least 3 characters." })
    .max(140, { error: "Subject must be 140 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(12, { error: "Message should be at least 12 characters." })
    .max(3000, { error: "Message must be 3,000 characters or fewer." }),
  /** Anti-spam honeypot field — real users leave this empty. */
  botcheck: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export type ContactFieldErrors = Partial<
  Record<keyof Omit<ContactFormValues, "botcheck">, string>
>;

export function extractFieldErrors(error: z.ZodError<ContactFormValues>): ContactFieldErrors {
  const flattened = z.flattenError(error);
  return {
    name: flattened.fieldErrors.name?.[0],
    email: flattened.fieldErrors.email?.[0],
    subject: flattened.fieldErrors.subject?.[0],
    message: flattened.fieldErrors.message?.[0],
  };
}
