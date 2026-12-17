import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

/**
 * Product card: category badges overlapping the top edge,
 * grayscale portrait image, white nameplate inset at the bottom.
 * Whole card links to the internal detail page.
 */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`View ${product.title} details`}
      className="group block pt-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <article className="relative">
        {/* Category badges overlapping the top edge */}
        <ul
          aria-label={`${product.title} categories`}
          className="absolute -top-[18px] left-[24px] z-10 flex flex-wrap items-center gap-[8px]"
        >
          {product.tags.map((tag) => (
            <li key={tag}>
              <span className="bg-card text-foreground inline-flex items-center rounded-[4px] px-[12px] py-[7px] text-[11px] leading-[14px] font-bold tracking-[0.04em] uppercase shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
                {tag}
              </span>
            </li>
          ))}
        </ul>

        {/* Image — grayscale with subtle dark gradient overlay */}
        <div className="relative aspect-[640/732] w-full overflow-hidden rounded-[20px] bg-muted">
          <div className="absolute inset-0 transition-transform duration-500 ease-power3-in-out group-hover:scale-[1.02] motion-reduce:transform-none">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top grayscale"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent"
          />
        </div>

        {/* White nameplate */}
        <div className="absolute right-[16px] bottom-[16px] left-[16px] flex items-center justify-between gap-[12px] rounded-[16px] bg-white px-[20px] py-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <div className="flex min-w-0 flex-col items-start gap-[2px]">
            <h3 className="truncate text-[18px] leading-[22px] font-bold text-foreground">
              {product.title}
            </h3>
            <p className="w-full min-w-0 truncate text-[13px] leading-[18px] font-medium text-muted-foreground">
              {product.description}
            </p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="text-foreground size-[20px] shrink-0 transition-transform duration-300 ease-power3-in-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
          />
        </div>
      </article>
    </Link>
  );
}
