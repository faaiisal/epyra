"use server";

import nodemailer from "nodemailer";

import { CONTACT, CONTACT_SERVICES } from "@/data/contact";

/** Destination inbox for contact form enquiries. */
const CONTACT_RECIPIENT_EMAIL = CONTACT.email;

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
