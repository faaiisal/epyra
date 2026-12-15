import {
  Button,
  Card,
  Container,
  Panel,
  SectionHeading,
  Tag,
  TagList,
} from "@/components/ui";

/**
 * Phase 1 foundation preview — placeholder only. Real sections land in
 * later phases; this exists so the design tokens can be verified visually.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Container width="hero" className="flex flex-col items-center gap-[36px] pt-section-page pb-section-md text-center">
        <span className="inline-flex items-center gap-[10px] rounded-full bg-card px-[12px] py-[4px] text-[13px] leading-[24px] font-medium text-muted-foreground">
          <span className="relative size-[8px] shrink-0" aria-hidden="true">
            <span className="bg-success animate-ripple absolute inset-0 rounded-full motion-reduce:hidden" />
            <span className="bg-success animate-ripple absolute inset-0 rounded-full [animation-delay:300ms] motion-reduce:hidden" />
            <span className="bg-success absolute inset-0 rounded-full" />
          </span>
          Phase 1 — foundation preview
        </span>

        <h1 className="max-w-[12.04em] text-h1">
          A design and engineering partner for scale-ups and enterprise products.
        </h1>

        <p className="text-lead text-muted-foreground max-w-[24.75em]">
          Typography, color, spacing, and reusable primitives — wired as
          tokens so every later section inherits the same system.
        </p>

        <div className="flex w-full flex-col items-center justify-center gap-[12px] md:w-auto md:flex-row md:gap-[10px]">
          <Button href="#preview" variant="brand" size="md" arrow className="w-full md:w-auto">
            Start a project
          </Button>
          <Button href="#preview" variant="secondary" size="md" arrow className="w-full md:w-auto">
            See our work
          </Button>
          <Button variant="ghost" size="sm">
            Ghost
          </Button>
        </div>
      </Container>

      <Container width="none" gutter={false} className="pb-section-md">
        <Panel tone="dark" headerTheme className="px-global py-section-md lg:px-[90px]">
          <div className="flex flex-col items-center gap-[32px] md:gap-[42px]">
            <SectionHeading
              tone="dark"
              title="Services"
              description="Websites, product design, and branding for startups where quality is non-negotiable."
            />
            <div className="grid w-full max-w-[500px] grid-cols-1 gap-[18px] md:max-w-[1224px] md:grid-cols-2 md:gap-[24px]">
              <Card tone="dark-surface" clipped>
                <h3 className="text-h3">Branding</h3>
                <p className="text-dark-muted pt-[12px]">
                  Dark card on a dark panel — verify muted text and tag contrast.
                </p>
                <TagList className="pt-[24px]">
                  <Tag>Figma</Tag>
                  <Tag>Logo</Tag>
                  <Tag selected>Brand portal</Tag>
                </TagList>
              </Card>
              <Card tone="dark-surface" clipped>
                <h3 className="text-h3">Product UI/UX</h3>
                <p className="text-dark-muted pt-[12px]">
                  Accent appears only where it is allowed: primary CTA, selected
                  tag, focus ring, and the status dot stays semantic green.
                </p>
                <TagList className="pt-[24px]">
                  <Tag>Web apps</Tag>
                  <Tag>Design systems</Tag>
                </TagList>
              </Card>
            </div>
          </div>
        </Panel>
      </Container>

      <Container width="hero" className="pb-section-lg text-center" id="preview">
        <p className="text-stat tabular-nums">40+</p>
        <p className="text-muted-foreground pt-[8px] text-[14px] leading-[22px] font-medium">
          Projects shipped — stat style with tabular numerals.
        </p>
      </Container>
    </main>
  );
}
