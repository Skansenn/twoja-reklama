import Link from "next/link";
import type { ReactNode } from "react";

type Variant =
  | "primary"
  | "dark"
  | "outline"
  | "outlineDark"
  | "link"
  | "linkDark";
type Size = "md" | "lg";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

const BASE =
  "group inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200";

const SIZES: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

/**
 * Jeden komponent = jeden wygląd CTA na całej stronie.
 *
 * `primary` ma CIEMNY tekst na zieleni z logo — biały tekst na #3AFA00
 * dawałby kontrast 1.3:1. Ciemny daje ~12:1.
 */
const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-primary text-forest-950 shadow-glow hover:-translate-y-0.5 hover:bg-primary-400 active:translate-y-0",
  /* Na zielonym banerze — ta sama geometria, odwrócona powierzchnia. */
  dark: "bg-forest-950 text-white shadow-lift hover:-translate-y-0.5 hover:bg-forest-900",
  outline:
    "border border-ink-200 bg-white text-ink-800 hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50",
  outlineDark:
    "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/10",
  link: "text-ink-800 underline decoration-primary-600 decoration-2 underline-offset-8 hover:text-primary-800",
  linkDark:
    "text-white underline decoration-primary decoration-2 underline-offset-8 hover:text-primary",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  className = "",
}: ButtonProps) {
  const isLink = variant === "link" || variant === "linkDark";
  const sizing = isLink ? "px-1 py-2 text-base" : SIZES[size];

  return (
    <Link
      href={href}
      className={`${BASE} ${sizing} ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
