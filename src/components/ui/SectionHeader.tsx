import Eyebrow from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  variant?: "default" | "particulier" | "zakelijk" | "light";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  variant = "default",
  align = "left",
  className,
}: SectionHeaderProps) {
  const isLight = variant === "light";
  return (
    <div
      className={cn(
        "max-w-[720px]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow
          variant={variant}
          className={cn("mb-4", align === "center" && "justify-center")}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl",
          isLight ? "text-paper" : "text-black",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-lg leading-normal",
            isLight ? "text-hairline" : "text-steel",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
