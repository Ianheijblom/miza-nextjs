import { cn } from "@/lib/utils/cn";

interface EyebrowProps {
  children: React.ReactNode;
  variant?: "default" | "particulier" | "zakelijk" | "light";
  className?: string;
}

const textColors: Record<NonNullable<EyebrowProps["variant"]>, string> = {
  default: "text-steel",
  particulier: "text-accent-yellow-deep",
  zakelijk: "text-accent-graphite-deep",
  light: "text-mist",
};

const lineColors: Record<NonNullable<EyebrowProps["variant"]>, string> = {
  default: "bg-steel",
  particulier: "bg-accent-yellow",
  zakelijk: "bg-accent-graphite",
  light: "bg-mist",
};

export default function Eyebrow({
  children,
  variant = "default",
  className,
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]",
        textColors[variant],
        className,
      )}
    >
      <span className={cn("inline-block h-px w-8 shrink-0", lineColors[variant])} />
      {children}
    </div>
  );
}
