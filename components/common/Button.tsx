import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  onClick?: () => void;
};

const variants = {
  primary: "bg-ink text-white hover:-translate-y-0.5 hover:shadow-soft",
  secondary: "bg-white text-ink ring-1 ring-line hover:-translate-y-0.5 hover:shadow-soft",
  ghost: "text-ink hover:bg-white/70"
};

export function Button({ children, href, variant = "primary", disabled, onClick }: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${disabled ? "pointer-events-none opacity-50" : ""}`;

  if (href && !disabled) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
