import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-tightest sm:text-[40px] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[16px] leading-relaxed ${
            light ? "text-white/65" : "text-slateink"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
