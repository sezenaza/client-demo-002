import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { reviewSummary, reviews, site } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-[6.5rem] bg-white py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Customer reviews"
              title="What homeowners say"
              description="Reviews are published on our Google Business Profile. Nothing on this page is written by us."
            />
          </Reveal>

          <Reveal delay={80}>
            <a
              href={site.maps.listing}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-sm border border-navy/10 bg-mist/70 px-6 py-5 transition-colors hover:border-copper/50"
            >
              <div>
                <p className="font-display text-[30px] font-bold leading-none text-navy">
                  {reviewSummary.rating}
                </p>
                <div
                  className="mt-2 flex gap-0.5"
                  aria-label={`${reviewSummary.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-copper text-copper"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <div className="border-l border-navy/10 pl-5">
                <p className="text-[13px] font-semibold text-navy">
                  {reviewSummary.count} Google reviews
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-slateink transition-colors group-hover:text-copper">
                  Read them on Google
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </p>
              </div>
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal as="li" key={review.quote.slice(0, 40)} delay={index * 70}>
              <figure className="flex h-full flex-col border border-navy/10 bg-white p-7 shadow-[0_1px_0_rgba(20,43,69,0.04)] transition-shadow duration-300 hover:shadow-card">
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-3.5 w-3.5 fill-copper text-copper"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[14px] leading-relaxed text-charcoal/85">
                  <span className="mr-1 font-display text-[20px] leading-none text-copper">
                    &ldquo;
                  </span>
                  {review.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-navy/10 pt-4">
                  <p className="font-display text-[13.5px] font-semibold text-navy">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slateink">{review.meta}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
