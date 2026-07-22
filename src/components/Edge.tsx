"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EDGE_ITEMS } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Serpentine chain: 4 nodes across the top, a wide U-turn on the right,
 * 3 back across the bottom, in a 1000x500 stage (2:1). */
const NODE_POS = [
  { x: 10, y: 25 },
  { x: 37, y: 25 },
  { x: 63, y: 25 },
  { x: 90, y: 25 },
  { x: 76.5, y: 75 },
  { x: 50, y: 75 },
  { x: 23.5, y: 75 },
];

/* Each segment: [x0, y0, cp1x, cp1y, cp2x, cp2y, x1, y1]. Endpoints sit on
 * the nodes and never move; control points get live sine offsets. */
const BASE_SEGS = [
  [100, 125, 190, 67, 280, 183, 370, 125],
  [370, 125, 460, 67, 540, 183, 630, 125],
  [630, 125, 720, 67, 810, 183, 900, 125],
  [900, 125, 1045, 160, 1045, 340, 765, 375],
  [765, 375, 675, 433, 585, 317, 500, 375],
  [500, 375, 415, 433, 323, 317, 235, 375],
];

const SWAY_AMP = 10; // px of control-point drift
const SWAY_SPEED = 1.6; // rad/s

/* d-string for segment i at time t. Joint phases are shared between the
 * cp2 of one segment and the cp1 of the next with mirrored sign, so the
 * thread stays tangent-continuous while it sways. */
function segD(i: number, t: number): string {
  const [x0, y0, c1x, c1y, c2x, c2y, x1, y1] = BASE_SEGS[i];
  const cp1 = c1y - SWAY_AMP * Math.sin(t * SWAY_SPEED + i * 1.1);
  const cp2 = c2y + SWAY_AMP * Math.sin(t * SWAY_SPEED + (i + 1) * 1.1);
  return `M ${x0} ${y0} C ${c1x} ${cp1}, ${c2x} ${cp2}, ${x1} ${y1}`;
}

/**
 * The 7-step USP journey: a living gradient thread sways continuously
 * between the nodes; on scroll the thread fades in and the numbered
 * steps fade up in order. Vertical timeline on small screens.
 */
export default function Edge() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Living string: re-plot the paths every frame with drifting
      // control points, cheap since it's just two paths
      const track = document.querySelector<SVGPathElement>("#edgeTrack");
      const thread = document.querySelector<SVGPathElement>("#edgeThread");
      const sway = () => {
        const t = gsap.ticker.time;
        const d = BASE_SEGS.map((_, i) => segD(i, t)).join(" ");
        track?.setAttribute("d", d);
        thread?.setAttribute("d", d);
      };
      gsap.ticker.add(sway);

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".edge-stage", start: "top 78%" },
      });
      tl.from("#edgeThread", { autoAlpha: 0, duration: 0.9, ease: "power2.out" });
      tl.from(
        ".edge-node",
        {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.09,
          // inline left/top position the nodes, never clear those
          clearProps: "opacity,visibility,transform",
        },
        "<0.15",
      );

      // Mobile timeline rows
      gsap.utils.toArray<HTMLElement>(".edge-step-m").forEach((row) => {
        gsap.from(row, {
          x: -20,
          autoAlpha: 0,
          duration: 0.5,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });

      return () => gsap.ticker.remove(sway);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="edge" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          title="The Accredian Edge"
          lede="Key aspects of our strategic training."
        />

        {/* Desktop: serpentine journey */}
        <div className="edge-stage relative mt-14 hidden aspect-[2/1] lg:block">
          <svg
            viewBox="0 0 1000 500"
            className="absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="oklch(57.2% 0.196 258)" />
                <stop offset="1" stopColor="oklch(72% 0.14 256)" />
              </linearGradient>
            </defs>
            {/* faint dashed shadow of the thread, slightly offset for depth */}
            <path
              id="edgeTrack"
              d={BASE_SEGS.map((_, i) => segD(i, 0)).join(" ")}
              stroke="var(--color-rule)"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
              transform="translate(0 10)"
              opacity="0.7"
            />
            {/* the living gradient thread */}
            <path
              id="edgeThread"
              d={BASE_SEGS.map((_, i) => segD(i, 0)).join(" ")}
              stroke="url(#edgeGrad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {EDGE_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className="edge-node absolute flex w-40 flex-col items-center text-center"
              style={{
                left: `${NODE_POS[index].x}%`,
                top: `${NODE_POS[index].y}%`,
                marginLeft: "-5rem",
                marginTop: "-2.5rem",
              }}
            >
              <span className="grid h-20 w-20 place-items-center rounded-full bg-accent-wash">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent font-display text-lg font-bold text-accent-ink shadow-[0_10px_24px_-8px_oklch(57%_0.196_258/0.55)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-4 font-display text-sm font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <ol className="relative mt-10 space-y-8 lg:hidden">
          <span
            aria-hidden
            className="absolute bottom-4 left-6 top-4 border-l-2 border-dashed border-accent/30"
          />
          {EDGE_ITEMS.map((item, index) => (
            <li key={item.title} className="edge-step-m relative flex items-start gap-5">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-bold text-accent-ink shadow-[0_8px_20px_-8px_oklch(57%_0.196_258/0.55)] ring-4 ring-paper">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
