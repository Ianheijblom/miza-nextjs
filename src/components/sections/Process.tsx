import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

interface ProcessProps {
  headerEyebrow: string;
  headerTitle: React.ReactNode;
  headerDescription?: string;
  steps: Array<{ number: string; title: string; description: string }>;
  variant?: "dark" | "light";
}

/**
 * Procesoverzicht in 4 of 5 stappen, donker of licht.
 * Bron: index.html process + styles.css .process-grid / .process-step.
 */
export default function Process({
  headerEyebrow,
  headerTitle,
  headerDescription,
  steps,
  variant = "dark",
}: ProcessProps) {
  const isDark = variant === "dark";
  return (
    <section
      className={cn("py-24 md:py-32", isDark ? "bg-black text-paper" : "bg-paper")}
    >
      <Container>
        <SectionHeader
          eyebrow={headerEyebrow}
          title={headerTitle}
          description={headerDescription}
          variant={isDark ? "light" : "default"}
          className="mb-12 lg:mb-16"
        />
        <div
          className={cn(
            "grid grid-cols-1 gap-8 md:grid-cols-2",
            steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
          )}
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className={cn(
                "border-t pt-7 transition-colors duration-300",
                isDark
                  ? "border-line-on-dark hover:border-paper"
                  : "border-line-strong hover:border-black",
              )}
            >
              <div
                className={cn(
                  "mb-6 text-[13px] font-medium tracking-[0.1em]",
                  isDark ? "text-mist" : "text-steel",
                )}
              >
                {step.number}
              </div>
              <div className="mb-3.5 text-[22px] font-medium tracking-[-0.015em]">
                {step.title}
              </div>
              <div
                className={cn(
                  "text-sm leading-relaxed",
                  isDark ? "text-hairline" : "text-steel",
                )}
              >
                {step.description}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
