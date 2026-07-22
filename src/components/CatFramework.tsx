"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CAT_STEPS } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The C·A·T framework as three columns, each letter held in a ring that
 * draws itself closed on scroll, a live take on the loop diagram the
 * original site shows as a static image. Genuinely ordinal, so the
 * rings close left to right.
 */
export default function CatFramework() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".cat-grid", start: "top 80%" },
      });
      tl.from(".cat-col", {
        y: 26,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.18,
        clearProps: "opacity,visibility,transform",
      });
      tl.to(
        ".cat-ring",
        {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.inOut",
          stagger: 0.18,
        },
        "<0.15",
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="cat" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          title="The CAT Framework"
          lede="Our proven approach to learning excellence."
        />

        <div className="cat-grid mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {CAT_STEPS.map((step) => (
            <article
              key={step.letter}
              className="cat-col group flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <div className="relative h-32 w-32">
                <svg
                  viewBox="0 0 128 128"
                  className="absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden
                >
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    fill="none"
                    stroke="var(--color-rule)"
                    strokeWidth="1.5"
                  />
                  <circle
                    className="cat-ring"
                    cx="64"
                    cy="64"
                    r="60"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset="1"
                  />
                </svg>
                <p
                  className="absolute inset-0 grid place-items-center font-display text-[3.4rem] font-semibold leading-none tracking-tight text-ink transition-colors duration-300 group-hover:text-accent"
                  aria-hidden
                >
                  {step.letter}
                </p>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
