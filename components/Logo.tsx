type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

/**
 * Text wordmark built for this site. The company's existing logo file could not
 * be retrieved from the official website, so no official mark is reproduced here.
 */
export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="3"
          className={isLight ? "fill-white/10" : "fill-navy"}
        />
        <path
          d="M7.5 21.5 20 10.5l12.5 11"
          fill="none"
          stroke="#C47B45"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        <path
          d="M12.5 26 20 19.4 27.5 26"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[9.5px] font-semibold uppercase tracking-[0.3em] ${
            isLight ? "text-copper-light" : "text-copper"
          }`}
        >
          Canada Standard
        </span>
        <span
          className={`mt-1.5 font-display text-[19px] font-bold leading-none tracking-tight ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          Roofing
        </span>
      </span>
    </span>
  );
}
