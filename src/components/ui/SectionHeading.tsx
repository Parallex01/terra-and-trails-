import { cn } from "../../lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicTitle?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  italicTitle,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" &&
          "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-5 flex items-center gap-4",
            align === "center" &&
              "justify-center"
          )}
        >
          <span
            className={cn(
              "h-px w-9",
              isDark
                ? "bg-gold"
                : "bg-forest/60"
            )}
          />

          <p
            className={cn(
              "text-[10px] font-semibold uppercase tracking-[0.25em]",
              isDark
                ? "text-gold"
                : "text-forest"
            )}
          >
            {eyebrow}
          </p>

          {align === "center" && (
            <span
              className={cn(
                "h-px w-9",
                isDark
                  ? "bg-gold"
                  : "bg-forest/60"
              )}
            />
          )}
        </div>
      )}

      <h2
        className={cn(
          "font-serif text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.025em]",
          isDark
            ? "text-ivory"
            : "text-forest"
        )}
      >
        {title}

        {italicTitle && (
          <>
            {" "}
            <span className="italic">
              {italicTitle}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-6 max-w-xl text-sm leading-7 md:text-base md:leading-8",
            align === "center" && "mx-auto",
            isDark
              ? "text-ivory/65"
              : "text-charcoal/70"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}