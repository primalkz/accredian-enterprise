"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DOMAINS } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Tabular spec sheet: each domain is a hairline-ruled row,
 * code · name · description. No cards. Rows arrive scroll by
 * scroll, each on its own trigger.
 */
export default function Domains() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".domain-row").forEach((row) => {
        gsap.from(row, {
          y: 20,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="domains" className="border-b border-rule bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          title="Our Domain Expertise"
          lede="Specialized programs designed to fuel innovation."
        />

        <dl className="mt-10 border-t border-rule">
          {DOMAINS.map((domain) => (
            <div
              key={domain.code}
              className="domain-row group grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-rule py-5 transition-colors duration-200 hover:bg-paper sm:grid-cols-[4rem_minmax(0,2fr)_minmax(0,3fr)] sm:gap-x-8"
            >
              <span className="tag text-muted transition-colors duration-200 group-hover:text-accent">
                {domain.code}
              </span>
              <dt className="font-display text-lg font-medium tracking-tight text-ink">
                {domain.title}
              </dt>
              <dd className="col-start-2 text-sm leading-relaxed text-muted sm:col-start-3">
                {domain.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
