"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FAQ_TABS } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 1:1 with the original enterprise page: card tab rail left, borderless
 * accordion right (open question turns accent, chevron flips), centered
 * Enquire CTA below. Motion is GSAP throughout: staggered entrances on
 * scroll, height:auto accordion, row re-staggers on tab switch. */
export default function Faq() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openEnquiry } = useEnquiry();
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isFirstRun = useRef(true);

  const selectTab = (index: number) => {
    setActiveTab(index);
    setOpenIndex(0);
  };

  // Entrance choreography: heading rises, tab cards cascade from the left,
  // each row arrives on its own trigger, CTA pops last. gsap.from keeps the
  // server-rendered content visible if the script never runs.
  useGSAP(
    () => {
      gsap.from(".faq-head > *", {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "all",
        scrollTrigger: { trigger: ".faq-head", start: "top 85%" },
      });
      gsap.from(".faq-tab", {
        x: -28,
        autoAlpha: 0,
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.09,
        clearProps: "all",
        scrollTrigger: { trigger: ".faq-rail", start: "top 82%" },
      });
      gsap.utils.toArray<HTMLElement>(".faq-row").forEach((row) => {
        gsap.from(row, {
          y: 24,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });
      gsap.from(".faq-cta", {
        y: 16,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.5,
        ease: "back.out(1.6)",
        clearProps: "all",
        scrollTrigger: { trigger: ".faq-cta", start: "top 94%" },
      });
    },
    { scope: root },
  );

  // Accordion: answers stay mounted (visible without JS); GSAP owns their
  // height. First run snaps closed ones shut, after that every toggle tweens
  // height to auto/0 for the smooth open.
  useGSAP(
    () => {
      const answers = gsap.utils.toArray<HTMLElement>(".faq-answer");
      answers.forEach((el, index) => {
        const isOpen = openIndex === index;
        if (isFirstRun.current) {
          gsap.set(el, { height: isOpen ? "auto" : 0, autoAlpha: isOpen ? 1 : 0 });
        } else {
          gsap.to(el, {
            height: isOpen ? "auto" : 0,
            autoAlpha: isOpen ? 1 : 0,
            duration: 0.5,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        }
      });
      isFirstRun.current = false;
    },
    { scope: root, dependencies: [openIndex, activeTab] },
  );

  // Tab switch: fresh rows rise in with a quick stagger.
  useGSAP(
    () => {
      if (!listRef.current) return;
      gsap.fromTo(
        ".faq-row",
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
          ease: "power3.out",
          stagger: 0.07,
          clearProps: "opacity,visibility,transform",
          overwrite: "auto",
        },
      );
    },
    { scope: root, dependencies: [activeTab] },
  );

  return (
    <section ref={root} id="faqs" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="faq-head">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-ink sm:text-4xl">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="faq-rail grid grid-cols-3 gap-2 lg:sticky lg:top-28 lg:flex lg:flex-col lg:gap-3 lg:self-start"
          >
            {FAQ_TABS.map((tab, index) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={activeTab === index}
                onClick={() => selectTab(index)}
                className={`faq-tab rounded-lg border px-2 py-3 text-center font-display text-sm font-semibold leading-snug tracking-tight transition-all duration-300 sm:text-base lg:w-full lg:px-6 lg:py-4 ${
                  activeTab === index
                    ? "border-rule bg-paper text-accent shadow-[0_10px_30px_-12px_oklch(57%_0.196_258/0.35)]"
                    : "border-rule bg-paper text-muted hover:-translate-y-0.5 hover:text-ink-2 hover:shadow-[0_8px_24px_-14px_oklch(24%_0.02_258/0.35)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div ref={listRef}>
            {FAQ_TABS[activeTab].faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="faq-row">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`font-display text-lg font-semibold tracking-tight transition-colors duration-300 ${
                        isOpen ? "text-accent" : "text-ink"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-accent" : "text-muted"
                      }`}
                    >
                      <path
                        d="M3 6l5 5 5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <div className="faq-answer overflow-hidden">
                    <p className="max-w-prose pb-6 pl-0.5 text-base leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={openEnquiry}
            className="faq-cta btn-shine h-12 rounded-lg bg-accent px-8 font-display text-base font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-deep active:translate-y-px"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
