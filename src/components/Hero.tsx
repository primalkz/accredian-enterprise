"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { HERO } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";
import Reveal from "./ui/Reveal";

export default function Hero() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="home" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-brand-100 to-brand-50">
        {/* soft decorative glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/70 blur-3xl" />

        <div className="relative grid items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-4 lg:py-0">
          <div className="max-w-xl">
            <Reveal>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
                {HERO.titleLines.map((line, lineIndex) => (
                  <span key={lineIndex} className="block">
                    {line.map((part, partIndex) =>
                      part.highlight ? (
                        <span key={partIndex} className="text-brand-600">
                          {part.text}
                        </span>
                      ) : (
                        <span key={partIndex}>{part.text}</span>
                      )
                    )}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-5 max-w-sm text-lg text-ink-700">{HERO.subtitle}</p>
            </Reveal>

            <Reveal delay={220}>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {HERO.checks.map((check) => (
                  <li
                    key={check}
                    className="flex items-center gap-2 text-sm font-medium text-ink-900"
                  >
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    {check}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={320}>
              <button
                type="button"
                onClick={openEnquiry}
                className="mt-8 rounded-lg bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Enquire Now
              </button>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative hidden justify-self-end lg:block">
            <Image
              src={HERO.image}
              alt="Business professionals ready to upskill their teams"
              width={560}
              height={520}
              priority
              className="h-[440px] w-auto rounded-2xl object-cover object-top"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
