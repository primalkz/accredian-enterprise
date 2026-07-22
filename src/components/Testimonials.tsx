"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PARTNERS, TESTIMONIALS } from "@/data/content";
import Reveal from "./ui/Reveal";

gsap.registerPlugin(useGSAP);

/**
 * T3 single huge quote: one testimonial at a time, set large, with a
 * mono index and typographic prev/next. No cards, no dot carousel.
 * Paging rises the fresh quote in; the scroll entrance stays with Reveal.
 */
export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const count = TESTIMONIALS.length;
  const testimonial = TESTIMONIALS[current];
  const root = useRef<HTMLElement>(null);
  const isFirstQuote = useRef(true);

  const goTo = (index: number) => setCurrent((index + count) % count);

  useGSAP(
    () => {
      if (isFirstQuote.current) {
        isFirstQuote.current = false;
        return;
      }
      gsap.fromTo(
        ".quote-swap",
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "all",
        },
      );
    },
    { scope: root, dependencies: [current] },
  );

  return (
    <section ref={root} id="testimonials" className="border-b border-rule bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <p className="tag text-muted">What our clients are saying</p>
        </Reveal>

        <Reveal delay={80}>
          <figure className="mt-10">
            <blockquote
              key={testimonial.company}
              className="quote-swap max-w-4xl font-display text-2xl font-medium leading-snug tracking-[-0.01em] text-ink [text-wrap:pretty] sm:text-3xl"
            >
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="quote-swap mt-8 flex items-center gap-4">
              {(() => {
                const partner = PARTNERS.find((p) => p.name === testimonial.company);
                return partner ? (
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-rule bg-paper p-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={partner.src}
                      alt={`${partner.name} logo`}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </span>
                ) : null;
              })()}
              <span>
                <span className="block font-display text-lg font-semibold tracking-tight text-ink">
                  {testimonial.company}
                </span>
                <span className="block text-sm text-muted">Enterprise partner</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-10 flex items-center gap-6 border-t border-rule pt-6">
          <p className="tag tabular-nums text-muted">
            {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 place-items-center rounded-md border border-rule text-ink-2 transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next testimonial"
              className="grid h-10 w-10 place-items-center rounded-md border border-rule text-ink-2 transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
