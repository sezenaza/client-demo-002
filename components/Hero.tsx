"use client";

import Image from "next/image";
import { ArrowRight, CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

const trustItems = [
  {
    icon: CalendarCheck,
    label: "Free estimates",
    detail: "No charge, no obligation",
  },
  {
    icon: MapPin,
    label: "Scarborough & the GTA",
    detail: "Local crews, local work",
  },
  {
    icon: Clock,
    label: "Open 7 days a week",
    detail: "6 AM – 10 PM",
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-80px)] flex-col overflow-hidden bg-navy-deep pb-16 lg:min-h-[calc(100svh-116px)] lg:pb-0"
    >
      <Image
        src="/images/hero-roof.jpg"
        alt="Newly completed charcoal architectural shingle roof on a two-storey home in Ontario"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/20"
        aria-hidden="true"
      />

      <div className="shell flex flex-1 flex-col justify-center pb-16 pt-16 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 rounded-sm border border-white/20 bg-white/[0.06] px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
            Residential &amp; commercial roofing · Scarborough, ON
          </p>

          <h1 className="mt-7 font-display text-[38px] font-bold leading-[1.03] tracking-tightest text-white sm:text-[54px] lg:text-[68px]">
            Reliable Roofing.
            <br />
            Quality That{" "}
            <span className="relative inline-block text-copper-light">
              Protects.
              <span
                className="absolute -bottom-1 left-0 h-[3px] w-full bg-copper/70"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-white/75 sm:text-[17.5px]">
            Professional roofing solutions designed to protect your property and
            give you peace of mind.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#quote" className="btn-primary group px-7 py-4">
              Request a Free Quote
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a href={site.phone.href} className="btn-ghost-light px-7 py-4">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now: {site.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15 bg-navy-deep/40 backdrop-blur-[2px]">
        <div className="shell flex flex-wrap items-center gap-x-6 gap-y-2 py-4 sm:grid sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10 sm:py-0">
          {trustItems.map(({ icon: Icon, label, detail }, index) => (
            <div
              key={label}
              className={`flex items-center gap-2.5 sm:gap-4 sm:py-6 ${
                index === 0 ? "sm:pr-8" : index === 1 ? "sm:px-8" : "sm:pl-8"
              }`}
            >
              <Icon
                className="h-4 w-4 shrink-0 text-copper sm:h-5 sm:w-5"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-[12.5px] font-semibold text-white sm:text-[14.5px]">
                  {label}
                </p>
                <p className="hidden text-[12.5px] text-white/55 sm:mt-0.5 sm:block">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
