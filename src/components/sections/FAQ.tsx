"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FAQS, FAQS_INTRO } from "@/data/faqs";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useHasMounted } from "@/hooks/useHasMounted";
import { cn } from "@/lib/utils";

/**
 * FAQs — centered title, single-open accordion of white cards.
 * First item open by default. Buttons carry aria-expanded/controls;
 * answers animate height with the reference easing, disabled on reduced motion.
 */
export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const reduce = useReducedMotion();
  const hasMounted = useHasMounted();
  const reduceMotion = hasMounted && reduce;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="relative z-0 scroll-mt-header">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container width="none" className="pt-section-md pb-section-lg">
        <div className="mx-auto flex w-full max-w-global flex-col items-center gap-[32px] md:gap-[42px]">
          <Reveal>
            <h2 id="faqs-heading" className="text-center">
              {FAQS_INTRO.title}
            </h2>
          </Reveal>

          <div className="flex w-full max-w-[540px] flex-col items-center gap-[14px]">
            {FAQS.map((faq, i) => {
              const open = openId === faq.id;
              const buttonId = `faq-button-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <Reveal key={faq.id} delay={i * 0.05} className="w-full">
                  <div
                    className={cn(
                      "bg-card w-full rounded-[4px] px-[18px] py-[18px] transition-colors duration-300 ease-power3-in-out",
                      !open && "hover:bg-card/85",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenId(open ? null : faq.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-[16px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <span className="text-[16px] leading-[1.4] font-bold">
                          {faq.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "size-[17px] shrink-0 transition-transform duration-300 ease-power3-in-out",
                            open && "rotate-180",
                          )}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-muted-foreground pt-[12px] text-[15px] leading-[1.55] tracking-[-0.02em]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
