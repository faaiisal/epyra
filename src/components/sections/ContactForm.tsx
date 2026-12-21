"use client";

import { useActionState, useCallback, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import Script from "next/script";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { CONTACT, CONTACT_SERVICES } from "@/data/contact";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const INITIAL_STATE: ContactFormState = { status: "idle" };
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const TURNSTILE_ACTION = "contact";

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: "light" | "dark" | "auto";
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// 16px on mobile prevents iOS Safari auto-zoom on focus; desktop keeps 15px.
const fieldClass =
  "h-[44px] rounded-[6px] border-border bg-background px-[14px] text-base shadow-none placeholder:text-muted-foreground/80 md:text-[15px]";

const selectClass =
  "h-[44px] w-full cursor-pointer appearance-none rounded-[6px] border border-border bg-background px-[14px] pr-[40px] text-base shadow-none transition-[color,box-shadow,border-color] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-[15px]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-destructive text-[13px] leading-[18px] font-medium">
      {message}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      size="md"
      shape="square"
      disabled={pending}
      aria-disabled={pending}
      className="w-full justify-between rounded-[6px] px-[20px] font-medium"
    >
      <span>{pending ? "Sending…" : "Send your message"}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="round"
        aria-hidden="true"
        className="-rotate-45"
      >
        <path d="M3.75 9h9M9 14.25 14.25 9 9 3.75" />
      </svg>
    </Button>
  );
}

/**
 * Contact form (client): fields, validation errors and success state.
 * Submission is handled by the `submitContactForm` Server Action —
 * success means the data validated; no email is sent yet (see actions/contact.ts).
 */
export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, INITIAL_STATE);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const renderTurnstile = useCallback(() => {
    if (
      !TURNSTILE_SITE_KEY ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current !== null
    ) {
      return;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: TURNSTILE_ACTION,
      theme: "auto",
    });
  }, []);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (turnstileWidgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [renderTurnstile]);

  // Turnstile tokens are single-use: reset the widget after a failed submit so retries get a fresh token.
  useEffect(() => {
    if (state.status === "error" && turnstileWidgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }, [state]);

  const errors = state.errors ?? {};
  const values = state.values ?? { name: "", email: "", service: CONTACT_SERVICES[0], message: "" };

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-[16px] rounded-[6px] border border-border bg-background p-[24px]"
      >
        <CheckCircle2 aria-hidden="true" className="text-success size-[28px]" />
        <p className="text-[17px] leading-[24px] font-bold">Thanks — your details has been received. We will get back to you soon. </p>
        {/* <p className="text-muted-foreground text-[15px] leading-[1.55]">
          This form currently validates your enquiry but does not send email yet, so nothing
          has been delivered. To reach us right now, write to{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-foreground font-semibold underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p> */}
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="relative flex flex-col gap-[20px]">
      {/* Honeypot field — hidden from real users; bots that fill it are silently ignored. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div aria-live="polite">
        {state.status === "error" && errors.form ? (
          <p role="alert" className="text-destructive text-[14px] font-medium">
            {errors.form}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
        <div className="flex flex-col gap-[8px]">
          <Label htmlFor="contact-name" className="text-[13px] font-semibold">
            Your name *
          </Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your name"
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClass}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div className="flex flex-col gap-[8px]">
          <Label htmlFor="contact-email" className="text-[13px] font-semibold">
            Work email *
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.co.uk"
            defaultValue={values.email}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClass}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <Label htmlFor="contact-service" className="text-[13px] font-semibold">
          What can we help with?
        </Label>
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            required
            defaultValue={values.service}
            aria-invalid={Boolean(errors.service) || undefined}
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className={cn(selectClass)}
          >
            {CONTACT_SERVICES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 right-[14px] size-[16px] -translate-y-1/2"
          />
        </div>
        <FieldError id="contact-service-error" message={errors.service} />
      </div>

      <div className="flex flex-col gap-[8px]">
        <Label htmlFor="contact-message" className="text-[13px] font-semibold">
          Tell us about your project *
        </Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Your goals, ideas and timing"
          defaultValue={values.message}
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? "contact-message-error" : "contact-privacy-note"}
          className="min-h-[150px] rounded-[6px] border-border bg-background px-[14px] py-[12px] text-base shadow-none md:text-[15px]"
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <p id="contact-privacy-note" className="text-muted-foreground text-[13px] leading-[19px]">
        {CONTACT.privacyNote}{" "}
        <a href={CONTACT.privacyHref} className="text-foreground underline underline-offset-4 hover:no-underline">
          {CONTACT.privacyLinkLabel}
        </a>
      </p>

      {TURNSTILE_SITE_KEY ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={renderTurnstile}
          />
          <div ref={turnstileContainerRef} className="min-h-[65px]" />
        </>
      ) : null}

      <SubmitButton />
    </form>
  );
}
