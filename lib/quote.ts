export const SERVICE_SELECT_EVENT = "csr:select-service";

/**
 * Scrolls to the quote form and (optionally) preselects a service in it,
 * so clicking a service anywhere on the page lands the visitor in a
 * pre-filled request form.
 */
export function requestQuote(service?: string) {
  if (typeof window === "undefined") return;

  if (service) {
    window.dispatchEvent(
      new CustomEvent<string>(SERVICE_SELECT_EVENT, { detail: service }),
    );
  }

  const target = document.getElementById("quote");
  if (!target) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}
