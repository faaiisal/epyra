"use server";

import { CONTACT_SERVICES } from "@/data/contact";

/**
 * Contact form action — server-side validation only.
 *
 * IMPORTANT: a successful result means the submission is VALID. No email
 * is sent and nothing is stored. To deliver enquiries later, wire a
 * provider (e.g. Resend) inside the success branch below:
 *
 *   await resend.emails.send({ from: ..., to: ..., replyTo: email, ... })
 *
 * and only return `status: "success"` after that call resolves.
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
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid work email.";
  if (!(CONTACT_SERVICES as readonly string[]).includes(values.service)) {
    errors.service = "Please choose what you need help with.";
  }
  if (values.message.length < 10) {
    errors.message = "Tell us a little more (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // TODO(resend): send the enquiry here, then return success only after delivery.
  return { status: "success", values };
}
