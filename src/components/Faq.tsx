"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_TABS } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

/** Tabbed FAQ (About the Course / Delivery / Miscellaneous) with accordions. */
export default function Faq() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openEnquiry } = useEnquiry();

  const selectTab = (index: number) => {
    setActiveTab(index);
    setOpenIndex(0);
  };

  return (
    <section id="faqs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading title="Frequently Asked {x}" highlight="Questions" />

      <div className="mt-12 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Category tabs */}
        <Reveal>
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex gap-2 overflow-x-auto lg:flex-col"
          >
            {FAQ_TABS.map((tab, index) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={activeTab === index}
                onClick={() => selectTab(index)}
                className={`shrink-0 rounded-xl border px-5 py-3 text-left text-sm font-semibold transition ${
                  activeTab === index
                    ? "border-brand-600 bg-brand-50 text-brand-600 shadow-sm"
                    : "border-ink-500/15 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Accordion for the active tab */}
        <Reveal delay={100}>
          <div className="divide-y divide-ink-500/10 rounded-2xl border border-ink-500/10 bg-white shadow-sm">
            {FAQ_TABS[activeTab].faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-ink-900 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                    <div>
                      <p className="px-6 pb-5 text-sm leading-relaxed text-ink-500">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10 text-center">
        <button
          type="button"
          onClick={openEnquiry}
          className="rounded-lg bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
        >
          Enquire Now
        </button>
      </Reveal>
    </section>
  );
}
