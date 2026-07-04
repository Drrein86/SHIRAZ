import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "text-center" : "text-start",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-light tracking-wide text-ink md:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mocha md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
