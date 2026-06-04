import Link from "next/link";

import { cn } from "@/lib/utils/cn";

type ButtonVariant =
  | "primary"
  | "primary-bright"
  | "cta"
  | "ghost"
  | "dark"
  | "zakelijk"
  | "zakelijk-bright"
  | "outline";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  size?: "sm" | "md";
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  "aria-label"?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium leading-none transition-all duration-200 cursor-pointer";

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-[11px] text-sm",
};

const variants: Record<ButtonVariant, string> = {
  // btn-cta / btn-light — groene CTA, op donkere achtergrond
  cta: "bg-accent-yellow-bright text-graphite font-semibold shadow-cta hover:bg-accent-yellow hover:text-snow hover:-translate-y-px hover:shadow-cta-hover",
  // btn-primary — groen op lichte achtergrond
  primary:
    "bg-accent-yellow text-paper hover:bg-accent-yellow-deep hover:-translate-y-px",
  // btn-primary-bright — helder groen op donkere achtergrond
  "primary-bright":
    "bg-accent-yellow-bright text-black hover:bg-accent-yellow hover:text-paper hover:-translate-y-px",
  // btn-zakelijk — blauw
  zakelijk:
    "bg-accent-graphite text-paper hover:bg-accent-graphite-deep hover:-translate-y-px",
  // btn-zakelijk-bright — helder blauw op donkere achtergrond
  "zakelijk-bright":
    "bg-accent-graphite-bright text-black hover:bg-accent-graphite hover:text-paper hover:-translate-y-px",
  // btn-ghost — transparant met rand, op donkere achtergrond
  ghost:
    "bg-transparent text-paper border border-line-on-dark hover:border-paper",
  // btn-dark — zwart op licht
  dark: "bg-black text-paper hover:bg-graphite",
  // btn-outline — rand op licht
  outline:
    "bg-transparent text-black border border-line-strong hover:border-black",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  children,
  onClick,
  type = "button",
  className,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    base,
    sizes[size],
    variants[variant],
    fullWidth && "w-full",
    className,
  );

  if (href) {
    const isInternal = href.startsWith("/");
    if (isInternal) {
      return (
        <Link
          href={href}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
