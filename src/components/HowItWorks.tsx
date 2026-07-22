"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DELIVERY_STEPS } from "@/data/content";
import Reveal from "./ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The page's one dark beat: a full-bleed graphite band carrying the
 * F4 step sequence (1.0 → 3.0). Light → dark → light rhythm. Steps
 * cascade in and each accent tick draws itself across its rule.
 */
export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".hiw-steps", start: "top 85%" },
      });
      tl.from(".hiw-step", {
        y: 26,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.14,
        clearProps: "all",
      });
      tl.from(
        ".hiw-tick",
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.6,
          ease: "power2.inOut",
          stagger: 0.14,
          clearProps: "all",
        },
        "<0.15",
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how-it-works" className="border-b border-rule bg-graphite">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="tag text-graphite-muted">Process</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-graphite-ink [text-wrap:balance] sm:text-4xl">
            How We Deliver Results That <span className="text-accent">Matter</span>
          </h2>
          <p className="mt-3 text-base text-graphite-muted">
            A structured three-step approach to skill development.
          </p>
        </Reveal>

        <ol className="hiw-steps mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {DELIVERY_STEPS.map((step) => (
            <li key={step.index} className="hiw-step relative border-t border-rule-2 pt-6">
              <span className="hiw-tick absolute -top-px left-0 h-px w-12 bg-accent" aria-hidden />
              <p className="text-sm font-semibold tracking-wide text-accent">{step.index}</p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-graphite-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-graphite-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
