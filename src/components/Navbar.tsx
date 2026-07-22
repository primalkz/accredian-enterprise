"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, VISIBLE_NAV } from "@/data/content";
import CommandPalette from "./CommandPalette";
import { useEnquiry } from "./EnquiryProvider";
import Logo from "./Logo";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  const visibleLinks = NAV_LINKS.filter((link) => VISIBLE_NAV.includes(link.href));

  // Scroll-spy, restricted to links shown in the bar: observing hidden
  // targets (like the #stats strip inside the hero) would steal the active
  // state from a visible link with nothing to show for it.
  useEffect(() => {
    const sections = NAV_LINKS.filter((link) => VISIBLE_NAV.includes(link.href))
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    // The callback only reports CHANGED entries, so track everything
    // currently in the band and always activate the topmost section;
    // otherwise a section leaving the band strands a stale highlight.
    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        const current = sections.find((el) => inBand.has(el.id));
        if (current) setActiveSection(current.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Global ⌘K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsPaletteOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <a href="#home" aria-label="Accredian home" className="flex items-center">
              <Logo />
            </a>
            <ul className="hidden items-center gap-5 lg:flex">
              {visibleLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`relative text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:text-ink ${
                        isActive
                          ? "font-semibold text-ink after:scale-x-100"
                          : "text-ink-2"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaletteOpen(true)}
              className="flex h-9 items-center gap-2 rounded-md border border-rule px-3 text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
              aria-label="Open command palette"
            >
              <span className="hidden text-sm leading-none sm:inline">Jump to…</span>
              <kbd className="tag leading-none">⌘ K</kbd>
            </button>
            <button
              type="button"
              onClick={openEnquiry}
              className="h-9 rounded-md bg-accent px-4 text-sm font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-deep active:translate-y-px"
            >
              Enquire Now
            </button>
          </div>
        </nav>
      </header>

      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
    </>
  );
}
