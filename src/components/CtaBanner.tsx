"use client";

import { useEnquiry } from "./EnquiryProvider";
import Reveal from "./ui/Reveal";

/** Final CTA: the original page's solid-blue closing banner. One sentence,
 * one contrasting button. The page's only accent flood, saved for the end. */
export default function CtaBanner() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-accent px-7 py-12 shadow-[0_28px_64px_-28px_oklch(57%_0.196_258/0.55)] sm:px-12">
            {/* soft light pooling in the top corner so the flood has depth */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 90% at 18% 0%, oklch(100% 0 0 / 0.14), transparent 60%)",
              }}
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="tag text-accent-ink/70">Get started</p>
                <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold tracking-[-0.015em] text-accent-ink [text-wrap:balance] sm:text-3xl">
                  Want to learn more about our training solutions?
                </h2>
                <p className="mt-2 text-base text-accent-ink/80">
                  Get expert guidance for your team&rsquo;s success.
                </p>
              </div>
              <button
                type="button"
                onClick={openEnquiry}
                className="btn-shine h-12 shrink-0 rounded-lg bg-paper px-8 font-display text-base font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_oklch(24%_0.02_258/0.4)] active:translate-y-0"
              >
                Contact Us
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
