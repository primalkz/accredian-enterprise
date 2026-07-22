"use client";

import { FOOTER } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";
import Logo from "./Logo";

/**
 * Ft5 statement footer: the brand's actual tagline as a large closing
 * line, then one muted meta row. No link farm, no social icon row.
 */
export default function Footer() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.02em] text-ink">
          {FOOTER.statement.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="text-accent">
            {FOOTER.statement.split(" ").slice(-1)}
          </span>
        </p>

        <div className="mt-12 flex flex-col gap-8 border-t border-rule pt-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {FOOTER.address}
            </p>
            <a
              href={`mailto:${FOOTER.email}`}
              className="mt-2 inline-block text-sm font-medium text-ink underline decoration-rule underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              {FOOTER.email}
            </a>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {FOOTER.companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors duration-200 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              onClick={openEnquiry}
              className="h-10 rounded-md border border-rule px-5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
            >
              Speak with our advisor
            </button>
          </div>
        </div>

        <p className="tag mt-10 text-muted">{FOOTER.copyright}</p>
      </div>
    </footer>
  );
}
