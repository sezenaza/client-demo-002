import { ArrowRight, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navLinks, services, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep pb-16 pt-16 text-white/70 lg:pb-0 lg:pt-20">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:gap-10">
          <div>
            <a href="#home" aria-label={`${site.name} — back to top`}>
              <Logo variant="light" />
            </a>
            <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-white/55">
              Residential and commercial roofing, roof repair and replacement,
              flat, metal and cedar roofing and eavestroughs across Scarborough,
              Toronto and the GTA.
            </p>
            <a
              href={site.phone.href}
              className="mt-6 inline-flex items-center gap-2 font-display text-[17px] font-bold text-white transition-colors hover:text-copper-light"
            >
              <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
              {site.phone.display}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-copper-light">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reviews"
                  className="text-[13.5px] text-white/65 transition-colors hover:text-white"
                >
                  Reviews
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-copper-light">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-[13.5px] text-white/65 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-copper-light">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4 text-[13.5px]">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                  aria-hidden="true"
                />
                <a
                  href={site.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-white/65 transition-colors hover:text-white"
                >
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postal}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-white/65 transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              {site.facebookUrl ? (
                <li className="flex gap-3">
                  <Facebook
                    className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                    aria-hidden="true"
                  />
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    Facebook
                  </a>
                </li>
              ) : null}
            </ul>

            <a
              href="#quote"
              className="mt-6 inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-[12.5px] font-semibold text-white transition-colors hover:border-copper hover:bg-copper"
            >
              Get a Free Quote
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-6 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-copper/70" aria-hidden="true" />
            {site.address.locality} · {site.hoursShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
