"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** Fades content up on its own ScrollTrigger as it enters the viewport.
 * gsap.from means the server-rendered content is never hidden if the script
 * fails; clearProps on complete so sticky/hover descendants keep working
 * (a lingering ancestor transform would re-anchor position: sticky). */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(ref.current, {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        delay: delay / 1000,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
