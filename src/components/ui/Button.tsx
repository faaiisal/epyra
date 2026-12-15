import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import {
  isValidElement,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ArrowIcon";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "secondary"
  | "card"
  | "ghost"
  | "outline";
export type ButtonSize = "sm" | "md" | "lg" | "xl" | "icon";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-black disabled:bg-primary/40",
  brand: "bg-brand text-brand-foreground hover:bg-brand-hover disabled:bg-brand/40",
  secondary:
    "border border-black/10 bg-secondary text-secondary-foreground hover:border-foreground hover:bg-foreground hover:text-background disabled:bg-secondary/40",
  card: "bg-card text-card-foreground hover:bg-foreground hover:text-background disabled:bg-card/40",
  ghost: "bg-transparent text-foreground disabled:text-foreground/40",
  outline:
    "border border-border bg-background text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground disabled:bg-background/40",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-[18px] py-[12px] text-[13px] leading-[18px] font-bold",
  md: "px-[24px] py-[18px] text-[15px] leading-[18px] font-bold",
  lg: "px-[28px] py-[20px] text-[15px] leading-[18px] font-bold",
  /* Tall editorial pill (hero CTAs): 52px tall, medium weight */
  xl: "px-[30px] py-[17px] text-[15px] leading-[18px] font-medium",
  icon: "size-10 p-0 [&_svg]:size-4 [&_svg]:shrink-0",
};

const BASE =
  "ease-power3-in-out inline-flex cursor-pointer items-center justify-center gap-[0.16667em] tracking-[-0.008em] whitespace-nowrap backdrop-blur-lg transition-[color,background-color,border-color,opacity,transform] duration-300 active:scale-[0.98] disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export type ButtonShape = "pill" | "square";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
  shape: ButtonShape = "pill",
) {
  return cn(
    BASE,
    shape === "square" ? "rounded-[2px]" : "rounded-full",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** `square` = sharp-cornered editorial buttons (hero); `pill` = default. */
  shape?: ButtonShape;
  className?: string;
  /** Render the square-cap arrow after the label. */
  arrow?: boolean;
  /** shadcn `asChild`: render the single child element with button styles (radix Slot). */
  asChild?: boolean;
}

type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

type LinkButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

/**
 * Pill CTA. Renders a `<button>` by default, or a Next `<Link>` when
 * `href` is passed.
 */
export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    shape = "pill",
    className,
    arrow = false,
    asChild = false,
  } = props;
  const classes = buttonClasses(variant, size, className, shape);

  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  );

  if (asChild && isValidElement(children)) {
    const {
      href: _href,
      variant: _v,
      size: _s,
      shape: _sh,
      arrow: _a,
      asChild: _ac,
      className: _cn,
      children: _ch,
      ...rest
    } = props as ButtonProps & { href?: string };
    void _href; void _v; void _s; void _sh; void _a; void _ac; void _cn; void _ch;
    return (
      <Slot className={classes} {...rest}>
        {children}
      </Slot>
    );
  }

  if ("href" in props && props.href) {
    const {
      href,
      variant: _v,
      size: _s,
      shape: _sh,
      arrow: _a,
      asChild: _ac,
      className: _cn,
      children: _ch,
      ...rest
    } = props as LinkButtonProps;
    void _v; void _s; void _sh; void _a; void _ac; void _cn; void _ch;
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    shape: _sh,
    arrow: _a,
    asChild: _ac,
    className: _cn,
    children: _ch,
    ...rest
  } = props as ButtonProps;
  void _v; void _s; void _sh; void _a; void _ac; void _cn; void _ch;
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
