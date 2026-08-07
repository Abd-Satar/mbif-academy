import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase",
            align === "center" && "justify-center",
            isLight ? "text-cream-400" : "text-eyebrow",
          )}
        >
          <span className="h-px w-7 bg-current" aria-hidden="true" />
          {eyebrow}
          {align === "center" && (
            <span className="h-px w-7 bg-current" aria-hidden="true" />
          )}
        </p>
      )}

      <h2
        className={cn(
          "text-3xl leading-tight font-bold sm:text-4xl lg:text-[2.75rem]",
          isLight ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            isLight ? "text-cream-100/75" : "text-ink/70",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
