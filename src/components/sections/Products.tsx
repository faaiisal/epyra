import { PRODUCTS, PRODUCTS_INTRO, UPCOMING_PRODUCTS_NOTE } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";

/**
 * Our Latest Products — light section, centered title/subtitle,
 * 2-up product grid and a full-width upcoming-products strip.
 */
export function Products() {
  const liveProducts = PRODUCTS.filter((p) => p.status === "live");

  return (
    <section id="products" aria-labelledby="products-heading" className="relative z-0 scroll-mt-[120px]">
      <Container width="global" className="py-section-md">
        <div className="flex flex-col items-center gap-[32px] md:gap-[42px]">
          <Reveal className="flex flex-col items-center gap-[12px] text-center">
            <h2 id="products-heading">{PRODUCTS_INTRO.title}</h2>
            <p className="text-muted-foreground text-body-lg max-w-[34ch] text-balance">
              {PRODUCTS_INTRO.description}
            </p>
          </Reveal>

          <ul className="grid w-full grid-cols-1 gap-[28px] md:grid-cols-2 md:gap-[24px]">
            {liveProducts.map((product, i) => (
              <li key={product.slug} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Upcoming products strip */}
          <Reveal delay={0.1} className="w-full">
            <div className="bg-card border-border/70 flex flex-col items-start justify-between gap-[16px] rounded-[20px] border p-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center md:p-[28px]">
              <div className="flex flex-col gap-[4px]">
                <h3 className="text-[18px] leading-[24px] font-bold">{UPCOMING_PRODUCTS_NOTE.title}</h3>
                <p className="text-muted-foreground text-[14px] leading-[20px] font-medium">
                  {UPCOMING_PRODUCTS_NOTE.description}
                </p>
              </div>
              <Button href={UPCOMING_PRODUCTS_NOTE.ctaHref} variant="primary" size="sm" arrow className="shrink-0">
                {UPCOMING_PRODUCTS_NOTE.ctaLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
