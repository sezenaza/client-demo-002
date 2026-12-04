"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/site";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback((direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + projects.length) % projects.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "Tab") {
        // Keep focus inside the viewer while it is open.
        const focusables = document
          .getElementById("project-viewer")
          ?.querySelectorAll<HTMLElement>("button");
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, step]);

  const active = activeIndex === null ? null : projects[activeIndex];

  return (
    <section id="projects" className="scroll-mt-[6.5rem] bg-mist py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our projects"
              title="Recent work, photographed on site"
              description="A look at roofs we have installed, repaired and finished across Scarborough and the GTA — from the first course of underlayment to the final ridge cap."
            />
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[240px] text-[13px] leading-relaxed text-slateink lg:text-right">
              Select any photo to view it larger. Use the arrow keys to move
              between images.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {projects.map((project, index) => {
            const featured = index === 0;
            return (
              <Reveal
                key={project.src}
                delay={index * 60}
                className={
                  featured
                    ? "col-span-2 lg:row-span-2"
                    : "col-span-1"
                }
              >
                <button
                  type="button"
                  onClick={(event) => {
                    lastFocused.current = event.currentTarget;
                    setActiveIndex(index);
                  }}
                  aria-label={`View larger: ${project.caption}`}
                  className={`group relative block w-full overflow-hidden rounded-sm bg-navy/5 ${
                    featured ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    sizes={
                      featured
                        ? "(min-width: 1024px) 50vw, 100vw"
                        : "(min-width: 1024px) 25vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left sm:p-5">
                    <span>
                      <span className="block font-display text-[13.5px] font-semibold text-white sm:text-[15px]">
                        {project.caption}
                      </span>
                      <span className="mt-1 hidden text-[11.5px] text-white/60 sm:block">
                        {project.detail}
                      </span>
                    </span>
                    <span className="mb-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors duration-300 group-hover:border-copper group-hover:bg-copper group-hover:text-white">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 text-[12.5px] text-slateink/80">
            All photographs shown are from completed Canada Standard Roofing jobs.
          </p>
        </Reveal>
      </div>

      {active ? (
        <div
          id="project-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-[60] flex flex-col bg-navy-deep/95 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <p className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
              {activeIndex !== null ? activeIndex + 1 : 0} / {projects.length}
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-navy-deep/60 text-white transition-colors hover:border-copper hover:bg-copper sm:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <figure className="flex w-full max-w-4xl flex-col items-center">
              <div className="relative h-[48vh] w-full sm:h-[60vh]">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 92vw"
                  className="rounded-sm object-contain"
                  priority
                />
              </div>
              <figcaption className="mt-5 max-w-xl text-center">
                <p className="font-display text-[15px] font-semibold text-white">
                  {active.caption}
                </p>
                <p className="mt-1 text-[12.5px] text-white/55">
                  {active.detail}
                </p>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-navy-deep/60 text-white transition-colors hover:border-copper hover:bg-copper sm:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
