"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

/** Animates 0 → target once the element scrolls into view. */
function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  const formatted = display >= 1000 ? `${Math.round(display / 1000)}K` : `${display}`;
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const [stats, setStats] = useState<Stat[]>([]);

  // Stats come from the internal API so the section works like a real
  // data-driven widget rather than hard-coded markup.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/stats")
      .then((response) => response.json())
      .then((data: { stats: Stat[] }) => {
        if (!cancelled) setStats(data.stats);
      })
      .catch(() => {
        // Fallback so the section never renders empty if the API fails
        if (!cancelled)
          setStats([
            { value: 10000, suffix: "+", label: "Professionals trained for exceptional career success" },
            { value: 200, suffix: "+", label: "Sessions delivered with unmatched learning excellence" },
            { value: 5000, suffix: "+", label: "Active learners engaged in dynamic courses" },
          ]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="stats" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        title="Our {x}"
        highlight="Track Record"
        subtitle="The Numbers Behind {x}"
        subtitleHighlight="Our Success"
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink-500/15">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 120} className="px-6 text-center">
            <span className="inline-block rounded-full bg-brand-100 px-6 py-2 text-2xl font-extrabold text-brand-700">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </span>
            <p className="mx-auto mt-4 max-w-[220px] text-sm text-ink-700">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
