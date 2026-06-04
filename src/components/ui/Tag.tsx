import { cn } from "@/lib/utils/cn";

interface TagProps {
  variant: "particulier" | "zakelijk" | "service" | "meta";
  withDot?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<TagProps["variant"], string> = {
  // audience-tag — donker pilletje op foto's
  particulier:
    "bg-black/[0.88] text-paper text-[11px] font-medium uppercase tracking-[0.15em] px-3 py-1.5 backdrop-blur-sm",
  zakelijk:
    "bg-black/[0.88] text-paper text-[11px] font-medium uppercase tracking-[0.15em] px-3 py-1.5 backdrop-blur-sm",
  // service-tag — lichte pill met rand
  service:
    "bg-paper border border-line text-graphite text-xs font-normal px-3 py-[7px]",
  // project-meta — kleine meta-regel met dot
  meta: "text-mist text-xs font-medium uppercase tracking-[0.12em]",
};

const dotColors: Record<TagProps["variant"], string> = {
  particulier: "bg-accent-yellow",
  zakelijk: "bg-accent-graphite",
  service: "bg-mist",
  meta: "bg-mist",
};

export default function Tag({
  variant,
  withDot = false,
  children,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded",
        variants[variant],
        className,
      )}
    >
      {withDot && (
        <span
          className={cn("inline-block h-1.5 w-1.5 rounded-full", dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
}
