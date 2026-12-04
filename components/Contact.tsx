import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-[6.5rem] overflow-hidden bg-navy py-20 lg:py-28"
    >
      <div className="hairline-grid absolute inset-0 -z-10 opacity-30" aria-hidden="true" />

      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Contact us</p>
            <h2 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-tightest text-white sm:text-[40px]">
              Tell us about your roof
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/65">
              Send a few details and we will get back to you with next steps and
              a free estimate. If it is urgent — a leak or storm damage — call us
              directly.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <a
              href={site.phone.href}
              className="group mt-9 flex items-center gap-4 border-y border-white/10 py-5"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-copper/40 text-copper-light transition-colors group-hover:bg-copper group-hover:text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Call or text
                </span>
                <span className="mt-1 block font-display text-[24px] font-bold tracking-tight text-white transition-colors group-hover:text-copper-light">
                  {site.phone.display}
                </span>
              </span>
            </a>
          </Reveal>

          <div className="mt-6 space-y-5">
            <Reveal delay={100}>
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4"
              >
                <MapPin
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-copper"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Visit
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-white/85 transition-colors group-hover:text-white">
                    {site.address.full}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={140}>
              <a href={`mailto:${site.email}`} className="group flex gap-4">
                <Mail
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-copper"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Email
                  </span>
                  <span className="mt-1 block text-[14px] text-white/85 transition-colors group-hover:text-white">
                    {site.email}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex gap-4">
                <Clock
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-copper"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Hours
                  </span>
                  <span className="mt-1 block text-[14px] text-white/85">
                    {site.hours}
                  </span>
                </span>
              </div>
            </Reveal>

            {site.facebookUrl ? (
              <Reveal delay={220}>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4"
                >
                  <MessageSquare
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-copper"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      Facebook
                    </span>
                    <span className="mt-1 block text-[14px] text-white/85">
                      Follow our latest work
                    </span>
                  </span>
                </a>
              </Reveal>
            ) : null}
          </div>
        </div>

        <Reveal delay={60}>
          <div id="quote" className="scroll-mt-[7.5rem] overflow-hidden rounded-sm shadow-lift">
            <div className="border-b border-navy/10 bg-mist px-6 py-5 sm:px-8">
              <h3 className="font-display text-[18px] font-bold tracking-tight text-navy">
                Request a free quote
              </h3>
              <p className="mt-1 text-[12.5px] text-slateink">
                Fields marked <span className="text-copper">*</span> are required.
                We reply during business hours, seven days a week.
              </p>
            </div>
            <QuoteForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
