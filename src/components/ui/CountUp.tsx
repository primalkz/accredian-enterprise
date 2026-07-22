"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type CountUpProps = {
  value: number;
  suffix?: string;
  /** Format 10000 as "10,000" (true) or "10K" (false) */
  grouped?: boolean;
};

/** Counts up to value once scrolled into view, writing textContent directly
 * so no React state churn. SSR shows the final number,
 * the count is an enhancement, never a gate on the content. */
export default function CountUp({ value, suffix = "", grouped = true }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const format = (n: number) =>
    grouped
      ? n.toLocaleString("en-US")
      : n >= 1000
        ? `${Math.round(n / 1000)}K`
        : `${n}`;

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;
      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 92%" },
        onUpdate: () => {
          node.textContent = format(Math.round(counter.n)) + suffix;
        },
      });
    },
    { dependencies: [value, suffix, grouped] },
  );

  // Proportional figures: Schibsted's tabular comma takes a full digit width
  // and reads as "10 , 000". The 1.2s count-up jitter is invisible in a
  // left-aligned block, so resting typography wins.
  return (
    <span ref={ref}>
      {format(value)}
      {suffix}
    </span>
  );
}
