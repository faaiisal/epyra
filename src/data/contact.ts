/**
 * Contact section content.
 * TODO: Replace the clearly-marked placeholders below with real LOGIC UNITE
 * contact details before launch. They are intentionally not real addresses.
 */
export const CONTACT = {
  eyebrow: "Let's talk",
  titleLine1: "Tell us what",
  titleLine2: "needs to change.",
  description:
    "A new product, an existing system or a stubborn everyday workflow — tell us the problem and who it affects, and we'll come back with a point of view.",
  /** TODO: replace with the real contact email. */
  email: "contact@logicunitebd.com",
  /** TODO: replace with the real office address lines. */
  addressLines: ["Dhaka", "Bangladesh"],
  formTitle: "Tell us a little about it.",
  privacyNote: "We'll use these details to respond to your enquiry. Read our",
  privacyLinkLabel: "privacy notice.",
  privacyHref: "/#legal",
} as const;

export const CONTACT_SERVICES = [
  "Web application",
  "Mobile app",
  "Brand identity",
  "Landing page",
  "Full website",
  "SAAS",
  "AI & ML",
  "UI/UX Design",
  "Something else",
] as const;

export type ContactService = (typeof CONTACT_SERVICES)[number];
