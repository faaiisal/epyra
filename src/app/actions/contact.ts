"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";

import { CONTACT, CONTACT_SERVICES } from "@/data/contact";

/** Destination inbox for contact form enquiries. */
// const CONTACT_RECIPIENT_EMAIL = CONTACT.email;
const CONTACT_RECIPIENT_EMAIL = "tusharkaiser@gmail.com";

const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MAX_LENGTH = 5000;

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_ENTRIES = 1000;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_EXPECTED_ACTION = "contact";

interface TurnstileVerifyResponse {
  success?: boolean;
  action?: string;
  hostname?: string;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Strips CR/LF characters so user input cannot inject extra SMTP headers
 * when interpolated into `subject` or `replyTo`.
 */
function stripNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return headerList.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (rateLimitStore.size > RATE_LIMIT_MAX_ENTRIES) {
    for (const [key, entry] of rateLimitStore) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

async function verifyTurnstileToken(token: string, clientIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || token.length === 0 || token.length > 2048) {
    return false;
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (clientIp !== "unknown") {
    body.set("remoteip", clientIp);
  }

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body,
    });
    if (!response.ok) return false;

    const result = (await response.json()) as TurnstileVerifyResponse;
    if (!result.success || result.action !== TURNSTILE_EXPECTED_ACTION) {
      return false;
    }

    const allowedHostnames = (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);
    if (allowedHostnames.length > 0 && (!result.hostname || !allowedHostnames.includes(result.hostname))) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Contact form action — validates fields and sends the enquiry via SMTP.
 */
export interface ContactFormState {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<"name" | "email" | "service" | "message" | "form", string>>;
  values?: {
    name: string;
    email: string;
    service: string;
    message: string;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = {
    name: stripNewlines(String(formData.get("name") ?? "")),
    email: stripNewlines(String(formData.get("email") ?? "")),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Honeypot check: silently succeed so bots do not retry or adapt.
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot.length > 0) {
    return { status: "success", values };
  }

  const clientIp = await getClientIp();
  if (isRateLimited(clientIp)) {
    return {
      status: "error",
      errors: { form: "Too many submissions. Please wait a few minutes and try again." },
      values,
    };
  }

  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (values.name.length > NAME_MAX_LENGTH) {
    errors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (!EMAIL_RE.test(values.email) || values.email.length > EMAIL_MAX_LENGTH) {
    errors.email = "Please enter a valid work email.";
  }

  if (!(CONTACT_SERVICES as readonly string[]).includes(values.service)) {
    errors.service = "Please choose what you need help with.";
  }

  if (values.message.length < 10) {
    errors.message = "Tell us a little more (at least 10 characters).";
  } else if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  if (!process.env.TURNSTILE_SECRET_KEY) {
    console.error("Missing TURNSTILE_SECRET_KEY in environment variables.");
    return {
      status: "error",
      errors: { form: "Bot verification is not configured yet. Please try again later." },
      values,
    };
  }

  const turnstileToken = String(formData.get("cf-turnstile-response") ?? "").trim();
  if (!turnstileToken) {
    return {
      status: "error",
      errors: { form: "Please complete the verification check and try again." },
      values,
    };
  }

  const turnstileValid = await verifyTurnstileToken(turnstileToken, clientIp);
  if (!turnstileValid) {
    return {
      status: "error",
      errors: { form: "Verification failed. Please try again." },
      values,
    };
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.error("Missing SMTP configuration in environment variables.");
    return {
      status: "error",
      errors: { form: "Email service is not configured yet. Please try again later." },
      values,
    };
  }

  try {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE !== "false",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || user,
      to: CONTACT_RECIPIENT_EMAIL,
      replyTo: values.email,
      subject: `[LogicUnitBD] New enquiry (${values.service}) from ${values.name}`,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Service: ${values.service}`,
        "",
        values.message,
      ].join("\n"),
    });

    return { status: "success", values };
  } catch (err) {
    console.error("Failed to send contact enquiry email:", err);
    return {
      status: "error",
      errors: { form: "Could not send your message right now. Please try again later." },
      values,
    };
  }
}
