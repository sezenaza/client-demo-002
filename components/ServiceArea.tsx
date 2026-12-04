import { Clock, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { serviceAreas, site } from "@/lib/site";

export function ServiceArea() {
  return (
    <section id="service-area" className="scroll-mt-[6.5rem] bg-mist py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Service area"
                title="Based in Scarborough. Working across the GTA."
                description="Our workshop is on Saddleback Court in Scarborough. We take on residential and commercial roofing work throughout Scarborough, Toronto and the surrounding Greater Toronto Area."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-9 space-y-5">
                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white text-copper shadow-sm">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slateink">
                      Office &amp; shop
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-medium leading-relaxed text-navy">
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postal}
                      <br />
                      {site.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white text-copper shadow-sm">
                    <Clock className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slateink">
                      Hours
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-medium text-navy">
                      {site.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-[12px] font-medium text-navy/80"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <a
                href={site.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy mt-8 px-6 py-3.5"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions on Google Maps
              </a>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-card">
              <iframe
                title="Map showing Canada Standard Roofing at 33 Saddleback Ct, Scarborough"
                src={site.maps.embed}
                width="100%"
                height="460"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[340px] w-full border-0 sm:h-[460px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 px-5 py-4">
                <p className="text-[12.5px] text-slateink">
                  {site.address.full}
                </p>
                <a
                  href={site.maps.listing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] font-semibold text-navy underline decoration-copper/50 decoration-2 underline-offset-4 hover:text-copper"
                >
                  View Google listing
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
