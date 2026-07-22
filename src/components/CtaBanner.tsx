"use client";

import { ArrowRight, Headset } from "lucide-react";
import { useEnquiry } from "./EnquiryProvider";
import Reveal from "./ui/Reveal";

export default function CtaBanner() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 px-6 py-10 sm:px-10">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.15),transparent_60%)]" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur">
                <Headset className="h-7 w-7" strokeWidth={1.8} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Want to Learn More About Our Training Solutions?
                </h2>
                <p className="mt-1 text-sm text-white/80">
                  Get Expert Guidance for Your Team&rsquo;s Success!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openEnquiry}
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-lg transition hover:bg-brand-50"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
