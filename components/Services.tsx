"use client";

import {
  ArrowUpRight,
  Building2,
  Droplets,
  Hammer,
  Home,
  Layers,
  PanelsTopLeft,
  RefreshCcw,
  Trees,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { requestQuote } from "@/lib/quote";
import { services, site } from "@/lib/site";

const icons: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  wrench: Wrench,
  replace: RefreshCcw,
  flat: Layers,
  metal: PanelsTopLeft,
  cedar: Trees,
  gutter: Droplets,
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-[6.5rem] bg-white py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  Roofing services for homes
                  <br className="hidden sm:block" /> and businesses across the GTA
                </>
              }
              description="From a single repair to a full tear-off and rebuild, our team handles the whole roof — decking, underlayment, shingles or membrane, flashing and drainage."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="lg:max-w-[260px] lg:text-right">
              <p className="text-[13px] leading-relaxed text-slateink">
                Not sure what your roof needs? Describe it and we will tell you
                honestly.
              </p>
              <a
                href={site.phone.href}
                className="mt-3 inline-flex items-center gap-2 font-display text-[15px] font-bold text-navy underline decoration-copper/50 decoration-2 underline-offset-4 transition-colors hover:text-copper hover:decoration-copper"
              >
                <Hammer className="h-4 w-4 text-copper" aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Home;
            return (
              <Reveal as="li" key={service.title} delay={index * 55}>
                <div className="group flex h-full flex-col bg-white p-6 transition-colors duration-300 hover:bg-mist/80 lg:p-7">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-navy/[0.04] text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-copper-light">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-navy/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[17.5px] font-bold leading-snug tracking-tight text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slateink">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => requestQuote(service.title)}
                    className="mt-6 inline-flex items-center gap-1.5 self-start text-[12.5px] font-semibold text-navy transition-colors hover:text-copper"
                  >
                    Request a quote
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={80}>
          <p className="mt-8 text-center text-[13.5px] text-slateink">
            Also available: shingle repair, soffit &amp; fascia, and siding
            installation.{" "}
            <a
              href="#quote"
              className="font-semibold text-navy underline decoration-copper/50 decoration-2 underline-offset-4 hover:text-copper"
            >
              Tell us what you need
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
