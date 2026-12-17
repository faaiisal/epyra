import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/** Product detail page (same-tab); live site opens externally from here. */
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  return {
    title: product ? `${product.title} — Logic Unite Products` : "Product — Logic Unite",
    description: product?.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <main className="flex flex-1 flex-col">
      <Container width="cta" className="flex flex-col items-start gap-[28px] pt-section-page pb-section-md">
        <Link
          href="/#products"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-[8px] text-[13px] leading-[18px] font-bold transition-colors duration-300"
        >
          <ArrowIcon direction="diagonal" className="size-[13px] -rotate-90" />
          All products
        </Link>

        <h1 className="text-h1">{product.title}</h1>
        <p className="text-lead text-muted-foreground max-w-[36ch]">{product.description}</p>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-muted">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1078px"
            className="object-cover object-top grayscale"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent"
          />
        </div>

        <ul aria-label={`${product.title} categories`} className="flex flex-wrap gap-[8px]">
          {product.tags.map((tag) => (
            <li
              key={tag}
              className="bg-muted text-foreground inline-flex items-center rounded-full px-[12px] py-[6px] text-[12px] leading-[16px] font-semibold"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-[20px]">
          {product.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-muted-foreground max-w-[62ch] text-[16px] leading-[1.6]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-[12px]">
          <Button
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the live ${product.title} site (opens in a new tab)`}
            variant="brand"
            size="md"
            className="gap-[8px]"
          >
            Visit live site
            <ArrowUpRight aria-hidden="true" className="size-[16px]" />
          </Button>
          <Button href="/#contact" variant="secondary" size="md" arrow>
            Start a project
          </Button>
        </div>
      </Container>
    </main>
  );
}
