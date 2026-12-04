import Image from "next/image";
import { Check, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { reasons, site } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-[6.5rem] overflow-hidden bg-navy py-20 lg:py-28"
    >
      <div className="hairline-grid absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-stretch lg:gap-20">
        <Reveal className="h-full">
          <div className="relative flex h-full flex-col">
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-sm sm:min-h-[420px]">
              <Image
                src="/images/workmanship.jpg"
                alt="Roofers fastening architectural shingles along a neatly finished roof course"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 ring-1 ring-inset ring-white/10"
                aria-hidden="true"
              />
            </div>
            <div
              className="absolute -bottom-5 -right-3 z-10 hidden border border-copper/40 bg-navy-deep px-6 py-5 sm:block lg:-right-6"
              aria-hidden="true"
            >
              <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-copper-light">
                Scarborough
              </p>
              <p className="mt-1.5 text-[12px] text-white/60">
                Serving Toronto &amp; the GTA
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-5 max-w-lg font-display text-[30px] font-bold leading-[1.1] tracking-tightest text-white sm:text-[40px]">
              A roofing contractor you can actually reach
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/65">
              A roof is only as good as the crew behind it. We keep the scope
              clear, the site tidy and the workmanship precise — because the
              details you never see are the ones that keep you dry.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-0">
            {reasons.map((reason, index) => (
              <Reveal as="li" key={reason.title} delay={index * 60}>
                <div className="flex gap-5 border-t border-white/10 py-5">
                  <span className="mt-0.5 font-display text-[13px] font-bold tracking-[0.1em] text-copper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-[16px] font-semibold text-white">
                      <Check
                        className="h-4 w-4 text-copper-light"
                        aria-hidden="true"
                      />
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="#quote" className="btn-primary px-6 py-3.5">
                Request a Free Quote
              </a>
              <a
                href={site.phone.href}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-white transition-colors hover:text-copper-light"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
