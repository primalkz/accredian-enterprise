"use client";

import { FOOTER } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";
import Logo from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./ui/SocialIcons";

const SOCIALS = [
  { label: "Facebook", icon: FacebookIcon },
  { label: "LinkedIn", icon: LinkedinIcon },
  { label: "Twitter", icon: TwitterIcon },
  { label: "Instagram", icon: InstagramIcon },
  { label: "YouTube", icon: YoutubeIcon },
];

export default function Footer() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer className="border-t border-ink-500/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ label, icon: SocialIcon }) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink-500/15 text-ink-500 transition hover:border-brand-600 hover:bg-brand-50 hover:text-brand-600"
                >
                  <SocialIcon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <button
              type="button"
              onClick={openEnquiry}
              className="rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
            >
              Enquire Now
            </button>
            <span className="text-xs text-ink-500">Speak with our Advisor</span>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-ink-500/10 pt-10 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-ink-900">Accredian</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER.companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-500 transition hover:text-brand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink-900">Contact Us</h3>
            <p className="mt-4 text-sm text-ink-500">
              Email us:{" "}
              <a
                href={`mailto:${FOOTER.email}`}
                className="font-medium text-brand-600 hover:underline"
              >
                {FOOTER.email}
              </a>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
              {FOOTER.address}
            </p>
          </div>
        </div>

        <p className="mt-10 border-t border-ink-500/10 pt-6 text-center text-xs text-ink-500">
          {FOOTER.copyright}
        </p>
      </div>
    </footer>
  );
}
