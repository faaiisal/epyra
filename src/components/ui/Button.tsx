import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ArrowIcon";

export type ButtonVariant = "primary" | "brand" | "secondary" | "card" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground disabled:bg-primary/40",
  brand: "bg-brand text-brand-foreground hover:bg-brand-hover disabled:bg-brand/40",
  secondary: "bg-secondary text-secondary-foreground disabled:bg-secondary/40",
  card: "bg-card text-card-foreground disabled:bg-card/40",
  ghost: "bg-transparent text-foreground disabled:text-foreground/40",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-[18px] py-[12px] text-[13px] leading-[18px]",
  md: "px-[24px] py-[18px] text-[15px] leading-[18px]",
  lg: "px-[28px] py-[20px] text-[15px] leading-[18px]",
};

const BASE =
  "ease-power3-in-out inline-flex cursor-pointer items-center justify-center gap-[0.16667em] rounded-full font-bold tracking-[-0.008em] whitespace-nowrap backdrop-blur-lg transition-[color,background-color,opacity,transform] duration-300 active:scale-[0.98] disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Render the square-cap arrow after the label. */
  arrow?: boolean;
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
    className,
    arrow = false,
  } = props;
  const classes = buttonClasses(variant, size, className);

  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  );

  if ("href" in props && props.href) {
    const { href, variant: _v, size: _s, arrow: _a, ...rest } =
      props as LinkButtonProps;
    void _v; void _s; void _a;
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, arrow: _a, ...rest } =
    props as ButtonProps;
  void _v; void _s; void _a;
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
