import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const variants = {
  solid:
    "bg-ink text-ivory border border-ink hover:bg-charcoal hover:border-charcoal",
  outline:
    "bg-transparent text-ink border border-ink hover:bg-ink hover:text-ivory",
  ghost: "bg-transparent text-ink border border-transparent hover:border-stone/40",
};

const sizes = {
  sm: "px-5 py-2 text-[0.65rem]",
  md: "px-7 py-2.5 text-[0.7rem]",
  lg: "px-9 py-3.5 text-[0.75rem]",
};

export function Button({
  href,
  variant = "solid",
  size = "md",
  className,
  children,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center tracking-luxury uppercase font-medium transition-all duration-500 ease-[var(--ease-lux)] disabled:opacity-40 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
