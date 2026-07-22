"use client";

import { PARTNERS } from "@/data/content";
import Reveal from "./ui/Reveal";

/**
 * Infinite logo marquee (the Magic UI logo-cloud pattern): the track holds
 * two copies of the list so the -50% keyframe loops without a seam; edges fade
 * via mask, hover pauses. Logos are monochrome at rest, colour on hover,
 * with per-brand heights so padded canvases read optically equal.
 */
export default function Partners() {
  return (
    <section id="clients" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <p className="tag text-muted">
            Proven partnerships with the industry&rsquo;s best
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="marquee mt-10">
            <ul className="marquee__track items-center gap-20 pr-20">
              {[...PARTNERS, ...PARTNERS].map((partner, index) => (
                <li
                  key={`${partner.name}-${index}`}
                  className="flex shrink-0 items-center"
                  aria-hidden={index >= PARTNERS.length}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.src}
                    alt={index < PARTNERS.length ? `${partner.name} logo` : ""}
                    loading="lazy"
                    className={`${partner.heightClass} w-auto object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
