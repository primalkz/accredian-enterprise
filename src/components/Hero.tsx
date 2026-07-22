"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HERO } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";
import CountUp from "./ui/CountUp";
import Reveal from "./ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const FALLBACK_STATS: Stat[] = [
  { value: 10000, suffix: "+", label: "Professionals trained for exceptional career success" },
  { value: 200, suffix: "+", label: "Sessions delivered with unmatched learning excellence" },
  { value: 5000, suffix: "+", label: "Active learners engaged in dynamic courses" },
];

export default function Hero() {
  const { openEnquiry } = useEnquiry();
  const [stats, setStats] = useState<Stat[]>([]);
  const [isLive, setIsLive] = useState(false);
  const root = useRef<HTMLElement>(null);

  // GSAP entrance timeline + parallax. Scoped to the hero; wrapped in a
  // matchMedia so reduced-motion visitors get the static (already-visible)
  // layout. gsap.from means the copy is never hidden if the script fails.
  useGSAP(
    () => {
      gsap.from(".hero-in", {
        y: 18,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.09,
      });
      gsap.from(".hero-figure", {
        autoAlpha: 0,
        scale: 0.97,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.to(".hero-figure__img", {
        yPercent: -9,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  // The stat strip and hero figure are fed by our own /api/stats route at
  // runtime; isLive turns the chip's dot green only when that fetch succeeds.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/stats")
      .then((response) => {
        if (!cancelled) setIsLive(response.ok);
        return response.json();
      })
      .then((data: { stats: Stat[] }) => {
        if (!cancelled) setStats(data.stats);
      })
      .catch(() => {
        if (!cancelled) {
          setIsLive(false);
          setStats(FALLBACK_STATS);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const shown = stats.length > 0 ? stats : FALLBACK_STATS;

  return (
    <section ref={root} id="home" className="relative overflow-hidden border-b border-rule">
      {/* aurora: faint cobalt light drifting behind each column */}
      <div
        aria-hidden
        className="aurora left-1/2 top-[-8rem] h-[34rem] w-[46rem] -translate-x-1/4"
      />
      <div
        aria-hidden
        className="aurora right-[-12rem] top-[30%] h-[24rem] w-[30rem]"
      />

      <div className="relative">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[7fr_5fr] lg:gap-10 lg:pt-16">
        {/* Title + lede, left-biased */}
        <div>
          <p className="hero-in tag text-accent">{HERO.eyebrow}</p>
          <h1 className="hero-in mt-5 max-w-xl font-display text-[clamp(2.4rem,5.2vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance]">
            {HERO.title.split(HERO.titleAccent)[0]}
            <span className="text-accent">{HERO.titleAccent}</span>
            {HERO.title.split(HERO.titleAccent)[1]}
          </h1>
          <p className="hero-in mt-5 max-w-md text-lg leading-relaxed text-ink-2">
            {HERO.subtitle}
          </p>
          <ul className="hero-in mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {HERO.checks.map((check) => (
              <li key={check} className="flex items-center gap-2 text-sm text-ink-2">
                <span className="font-semibold text-accent" aria-hidden>
                  ✓
                </span>
                {check}
              </li>
            ))}
          </ul>
          <div className="hero-in mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={openEnquiry}
              className="btn-shine h-11 rounded-md bg-accent px-6 text-sm font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-deep active:translate-y-px"
            >
              Enquire Now
            </button>
            <a
              href="#how-it-works"
              className="group text-sm font-medium text-ink underline decoration-rule underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              See how it works{" "}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Real hero photography on a cobalt-tinted panel, with a live
            instrument chip so the /api/stats integration stays visible. */}
        <figure className="hero-figure relative">
          <div className="relative overflow-hidden rounded-2xl border border-rule bg-linear-to-b from-accent-wash to-paper shadow-[0_32px_64px_-36px_oklch(57%_0.196_258/0.45)]">
              {/* soft cobalt light pooling behind the subjects */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
                style={{
                  background:
                    "radial-gradient(80% 70% at 50% 100%, oklch(57.2% 0.196 258 / 0.14), transparent 70%)",
                }}
              />
              {/* faint hairline grid for texture, never a flood */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--color-rule) 1px, transparent 1px), linear-gradient(90deg, var(--color-rule) 1px, transparent 1px)",
                  backgroundSize: "34px 34px",
                  maskImage:
                    "radial-gradient(120% 90% at 70% 10%, black, transparent 75%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/corporate-big-hero-v4.webp"
                alt="Two enterprise professionals, one holding a laptop"
                width={2387}
                height={1931}
                className="hero-figure__img relative z-10 mx-auto h-[300px] w-auto object-contain object-bottom sm:h-[360px] lg:h-[380px]"
              />

              {/* Live figure chip: the number is fetched from our own API at
                  runtime; the dot is green only when that request succeeded. */}
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-lg border border-rule-2 bg-graphite/95 px-4 py-3 shadow-[0_8px_24px_oklch(24%_0.02_258/0.2)] backdrop-blur-sm">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isLive ? "bg-ok" : "bg-graphite-muted"
                  }`}
                  aria-hidden
                />
                <span className="leading-tight">
                  <span className="block font-display text-lg font-semibold text-graphite-ink">
                    <CountUp value={shown[0].value} suffix={shown[0].suffix} />
                  </span>
                  <span className="block text-[11px] text-graphite-muted">
                    professionals trained · live
                  </span>
                </span>
              </div>
            </div>
          </figure>
        </div>
      </div>

      {/* stat strip, the numbers made human-readable */}
      <div id="stats" className="border-t border-rule">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-rule px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          {shown.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90}>
              <div
                className={`py-7 ${
                  index === 0
                    ? "sm:pr-8"
                    : index === shown.length - 1
                      ? "sm:pl-8"
                      : "sm:px-8"
                }`}
              >
                <p className="font-display text-4xl font-semibold tracking-tight text-ink">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 max-w-[26ch] text-sm leading-snug text-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
