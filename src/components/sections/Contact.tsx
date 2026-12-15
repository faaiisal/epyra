import { CONTACT } from "@/data/contact";
import { Container } from "@/components/ui/Container";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";

/**
 * Contact — two-column section: pitch + contact details left,
 * validated enquiry form card right. Anchor target for all "/#contact" links.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative z-0 scroll-mt-[120px]">
      <Container width="global" className="py-section-lg">
        <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-2 lg:gap-[64px]">
          {/* Left: pitch + details */}
          <Reveal>
            <div className="flex max-w-[480px] flex-col items-start gap-[24px] lg:pt-[16px]">
              <MonoLabel>{CONTACT.eyebrow}</MonoLabel>
              <h2
                id="contact-heading"
                className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.03em]"
              >
                <span className="block">{CONTACT.titleLine1}</span>
                <span className="text-muted-foreground block">{CONTACT.titleLine2}</span>
              </h2>
              <p className="text-body-lg text-muted-foreground max-w-[34ch]">
                {CONTACT.description}
              </p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-foreground text-[15px] leading-[22px] font-semibold underline-offset-4 hover:underline"
              >
                {CONTACT.email}
              </a>
              <address className="text-muted-foreground text-[15px] leading-[24px] not-italic">
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </Reveal>

          {/* Right: form card */}
          <Reveal delay={0.1}>
            <div className="bg-card border-border/70 rounded-[8px] border p-[26px] shadow-[0_8px_32px_rgba(0,0,0,0.06)] md:p-[32px]">
              <h3 className="pb-[24px] text-[24px] leading-[30px] font-bold tracking-[-0.02em] md:text-[27px]">
                {CONTACT.formTitle}
              </h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
