"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const AUTO_ADVANCE_MS = 6000;

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => setCurrent((index + TESTIMONIALS.length) % TESTIMONIALS.length),
    []
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => goTo(current + 1), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [current, isPaused, goTo]);

  return (
    <section id="testimonials" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Testimonials from {x}"
          highlight="Our Partners"
          subtitle="What {x} Are Saying"
          subtitleHighlight="Our Clients"
        />

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {TESTIMONIALS.map((testimonial) => (
                  <figure
                    key={testimonial.company}
                    className="w-full shrink-0 rounded-2xl border border-ink-500/10 bg-white p-8 shadow-sm sm:p-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-bold tracking-wide text-brand-700">
                        {testimonial.company}
                      </span>
                      <Quote className="h-8 w-8 text-brand-200" aria-hidden />
                    </div>
                    <blockquote className="mt-6 text-base leading-relaxed text-ink-700">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </figure>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous testimonial"
              className="absolute -left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-ink-500/10 bg-white p-2.5 text-ink-700 shadow-md transition hover:text-brand-600 sm:block lg:-left-16"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next testimonial"
              className="absolute -right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-ink-500/10 bg-white p-2.5 text-ink-700 shadow-md transition hover:text-brand-600 sm:block lg:-right-16"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.company}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  current === index ? "w-6 bg-brand-600" : "w-2 bg-brand-200"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
