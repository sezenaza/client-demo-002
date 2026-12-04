"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-deep text-white/70 md:block">
        <div className="shell flex h-9 items-center justify-between text-[12px]">
          <a
            href={site.maps.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
            {site.address.full}
          </a>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
              {site.hoursShort}
            </span>
            <a
              href={site.phone.href}
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-copper-light"
            >
              <Phone className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
              {site.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b bg-white/95 backdrop-blur transition-all duration-300 ${
          scrolled
            ? "border-navy/10 shadow-[0_10px_30px_-18px_rgba(20,43,69,0.45)]"
            : "border-transparent"
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-[68px]" : "h-[80px]"
          }`}
        >
          <a
            href="#home"
            className="rounded-sm"
            aria-label={`${site.name} — back to top`}
          >
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[14px] font-medium text-navy/75 transition-colors hover:text-navy"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-copper transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={site.phone.href}
              className="flex flex-col leading-tight"
              aria-label={`Call ${site.name} at ${site.phone.display}`}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slateink">
                Call us
              </span>
              <span className="font-display text-[15px] font-bold text-navy transition-colors hover:text-copper">
                {site.phone.display}
              </span>
            </a>
            <a href="#quote" className="btn-navy px-5 py-3 text-[13px]">
              Get a Free Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-navy/15 text-navy transition-colors hover:border-navy lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-b border-navy/10 bg-white shadow-lg lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-navy/5 py-3.5 font-display text-[16px] font-semibold text-navy"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 grid gap-3 pb-3">
            <a
              href={site.phone.href}
              onClick={() => setOpen(false)}
              className="btn-ghost-light border-navy/20 !text-navy hover:!bg-navy hover:!text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone.display}
            </a>
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="btn-primary"
            >
              Get a Free Quote
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
