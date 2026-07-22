"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AUDIENCES } from "@/data/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Immersive band: the office photo runs full-bleed behind a dark wash and
 * drifts on a scrubbed parallax; the heading and four glass audience cards
 * ride over it. The page's one photographic beat.
 */
export default function WhoShouldJoin() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Oversized so the drift never exposes an edge.
      gsap.fromTo(
        ".wsj-bg",
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(".wsj-head > *", {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "opacity,visibility,transform",
        scrollTrigger: { trigger: ".wsj-head", start: "top 82%" },
      });
      gsap.from(".wsj-card", {
        y: 30,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "opacity,visibility,transform",
        scrollTrigger: { trigger: ".wsj-cards", start: "top 86%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden border-b border-rule">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/business-v2.webp"
        alt=""
        aria-hidden
        className="wsj-bg absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* dark wash so the type owns the frame */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-ink/85 via-ink/75 to-ink/85"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
        <div className="wsj-head max-w-2xl">
          <p className="tag text-accent-ink/70">Who should join?</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-accent-ink [text-wrap:balance] sm:text-4xl">
            Strategic Skill{" "}
            <span className="text-[oklch(78%_0.11_256)]">Enhancement</span>
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-accent-ink/75">
            Purpose-built learning tracks for every stage of the professional
            journey, from first job to boardroom.
          </p>
        </div>

        <div className="wsj-cards mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((audience) => (
            <article
              key={audience.title}
              className="wsj-card rounded-xl border border-accent-ink/15 bg-accent-ink/10 p-6 backdrop-blur-md transition-colors duration-300 hover:bg-accent-ink/15"
            >
              <h3 className="font-display text-base font-semibold tracking-tight text-accent-ink">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-accent-ink/70">
                {audience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
