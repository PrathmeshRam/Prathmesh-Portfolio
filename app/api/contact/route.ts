import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  contactFormSchema,
  extractFieldErrors,
} from "@/lib/contact-schema";

export const runtime = "nodejs";

/**
 * Simple in-memory sliding-window rate limiter per IP.
 * For multi-region production traffic, replace with Upstash Redis or Vercel KV.
 */
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);

  // Prevent unbounded growth in long-running Node processes.
  if (ipRequests.size > 1000) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, fresh);
      }
    }
  }

  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        error: "Too many messages sent recently. Please try again in 15 minutes.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        code: "VALIDATION_ERROR",
        error: "Please fix the highlighted fields and try again.",
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, botcheck } = parsed.data;

  // Silently accept honeypot hits so bots do not retry.
  if (botcheck && botcheck.trim().length > 0) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        success: false,
        code: "NOT_CONFIGURED",
        error:
          "Contact form delivery is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL on the server (or switch NEXT_PUBLIC_CONTACT_PROVIDER to web3forms/formspree).",
      },
      { status: 503 }
    );
  }

  const safeSubject = sanitizeHeader(`[Portfolio] ${subject}`);
  const textBody = [
    "New message from your portfolio website:",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: ui-sans-serif, system-ui, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 18px; color: #0f766e;">New Portfolio Contact Message</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr>
          <td style="padding: 6px 0; width: 90px; color: #475569; font-weight: 600;">Name</td>
          <td style="padding: 6px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #475569; font-weight: 600;">Email</td>
          <td style="padding: 6px 0;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #475569; font-weight: 600;">Subject</td>
          <td style="padding: 6px 0;">${escapeHtml(subject)}</td>
        </tr>
      </table>
      <div style="padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: safeSubject,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          code: "PROVIDER_ERROR",
          error: "Unable to send your message right now. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thanks for reaching out—your message has been sent.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "SERVER_ERROR",
        error: "An unexpected error occurred while sending your message.",
      },
      { status: 500 }
    );
  }
}
