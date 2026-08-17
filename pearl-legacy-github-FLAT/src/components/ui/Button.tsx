import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 ease-elegant whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-matte-black hover:bg-gold-light hover:-translate-y-0.5 shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset]",
  secondary:
    "border border-gold text-gold hover:bg-gold hover:text-matte-black hover:-translate-y-0.5",
  ghost:
    "border border-clean-white/40 text-clean-white hover:border-gold hover:text-gold",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
