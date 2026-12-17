import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FOOTER_COLUMNS } from "@/data/footer";
import { Logo } from "./Logo";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "GitHub", href: "https://github.com" },
];

/**
 * Dark footer panel with rounded top corners, link columns, socials,
 * and an oversized wordmark baseline.
 */
export function Footer() {
  return (
    <footer data-header="dark" className="pt-section-sm relative z-10">
      <div className="bg-dark text-dark-foreground pt-section-sm relative overflow-clip rounded-t-panel">
        <div className="px-[24px] md:px-[48px]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[56px] xl:flex-row xl:justify-between">
            <div className="flex flex-col items-start gap-[20px]">
              <Link href="/" aria-label="Logic Unite home">
                <Logo tone="light" />
              </Link>
              <p className="text-dark-muted max-w-[28ch] text-[14px] leading-[22px] font-medium">
                A design and engineering partner for scale-ups and enterprise
                products.
              </p>
              <div className="flex flex-wrap items-center gap-[8px]">
                {SOCIALS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Logic Unite on ${label} (opens in new tab)`}
                    className="bg-dark-surface text-dark-foreground hover:bg-brand inline-flex items-center gap-[6px] rounded-full px-[14px] py-[8px] text-[13px] leading-[18px] font-bold transition-colors duration-300 ease-power3-in-out"
                  >
                    {label}
                    <ArrowIcon direction="diagonal" className="size-[13px]" />
                  </a>
                ))}
              </div>
            </div>

            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-[48px] gap-y-[40px] md:grid-cols-4"
            >
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="flex flex-col gap-[14px]">
                  <h3 className="text-dark-muted text-[13px] leading-[18px] font-bold tracking-[-0.008em]">
                    {col.heading}
                  </h3>
                  <ul className="flex flex-col gap-[10px]">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-dark-foreground/85 hover:text-dark-foreground text-[14px] leading-[20px] font-medium transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className="px-[24px] md:px-[48px]">
          <div className="border-dark-surface mx-auto mt-[56px] flex max-w-[1200px] flex-wrap items-center justify-between gap-[12px] border-t py-[20px]">
            <p className="text-dark-muted text-[13px] leading-[18px] font-medium">
              © 2026 Logic Unite. All rights reserved.
            </p>
            <p className="text-dark-muted text-[13px] leading-[18px] font-medium">
              Designed &amp; built in-house
            </p>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="text-dark-surface pointer-events-none -mb-[0.3em] text-center text-[21vw] leading-[0.85] font-bold tracking-[-0.04em] whitespace-nowrap select-none"
        >
          logic unite
        </p>
      </div>
    </footer>
  );
}
