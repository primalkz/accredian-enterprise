"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SEGMENTS } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Four photo cards, as on the original page. Each card's image unmasks with
 * a scale-settle as it scrolls in (the photo starts oversized and eases to
 * rest), then zooms gently on hover.
 */
export default function Segmentation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".seg-card").forEach((card, index) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 88%" },
          delay: (index % 4) * 0.08,
        });
        tl.from(card, {
          y: 28,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        });
        tl.from(
          card.querySelector(".seg-img"),
          { scale: 1.18, duration: 1.1, ease: "power2.out" },
          "<",
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          title="Tailored Course Segmentation"
          lede="Explore custom-fit courses designed to address every professional focus."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((segment) => (
            <article key={segment.title} className="seg-card group">
              <div className="overflow-hidden rounded-xl border border-rule">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={segment.image}
                  alt={`${segment.title} training`}
                  loading="lazy"
                  className="seg-img aspect-[4/3] w-full object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                {segment.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {segment.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
