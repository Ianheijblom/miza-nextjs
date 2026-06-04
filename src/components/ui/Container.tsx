import { cn } from "@/lib/utils/cn";

interface ContainerProps {
  variant?: "default" | "narrow";
  className?: string;
  children: React.ReactNode;
}

export default function Container({
  variant = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 md:px-8",
        variant === "narrow" ? "max-w-narrow" : "max-w-container",
        className,
      )}
    >
      {children}
    </div>
  );
}
