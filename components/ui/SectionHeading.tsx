import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
};

/**
 * Wspólny nagłówek sekcji — gwarantuje identyczną hierarchię
 * (nadtytuł → H2 → lead) i te same odstępy w każdej sekcji.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"} ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
          isDark
            ? "border-white/15 bg-white/5 text-primary"
            : "border-primary-200 bg-primary-50 text-primary-800"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        {eyebrow}
      </span>

      <h2
        className={`mt-6 text-balance text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
            isDark ? "text-forest-300" : "text-ink-600"
          } ${align === "center" ? "mx-auto max-w-2xl" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
