"use client";

import { useCallback, useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/content";
import { useEnquiry } from "./EnquiryProvider";

type Command = {
  label: string;
  hint: string;
  action: () => void;
};

type CommandPaletteProps = {
  isOpen: boolean;
  onClose: () => void;
};

/**
 * A real, working ⌘K palette.
 * Sections + the enquiry action, filterable, keyboard-navigable.
 * The dialog mounts fresh each open, so query/selection reset for free.
 */
export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  if (!isOpen) return null;
  return <PaletteDialog onClose={onClose} />;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const { openEnquiry } = useEnquiry();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const commands: Command[] = [
    ...NAV_LINKS.map((link) => ({
      label: link.label,
      hint: `jump ${link.href}`,
      action: () => {
        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
      },
    })),
    {
      label: "Enquire now",
      hint: "open enquiry form",
      action: openEnquiry,
    },
    {
      label: "Email us",
      hint: "enterprise@accredian.com",
      action: () => {
        window.location.assign("mailto:enterprise@accredian.com");
      },
    },
  ];

  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const run = useCallback(
    (command: Command) => {
      onClose();
      command.action();
    },
    [onClose]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
      }
      if (event.key === "Enter" && filtered[activeIndex]) {
        run(filtered[activeIndex]);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [filtered, activeIndex, onClose, run]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-[14vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-[10px] border border-rule bg-paper shadow-[0_16px_48px_oklch(24%_0.02_258/0.18)]">
        <div className="flex items-center gap-3 border-b border-rule px-4">
          <span className="tag text-muted">&gt;</span>
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section…"
            className="w-full bg-transparent py-3.5 text-sm text-ink outline-none placeholder:text-muted"
            aria-label="Search sections"
          />
          <kbd className="tag rounded border border-rule px-1.5 py-0.5 text-muted">
            esc
          </kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto py-1.5">
          {filtered.length === 0 && (
            <li className="px-4 py-3 text-sm text-muted">
              No match for &ldquo;{query}&rdquo;
            </li>
          )}
          {filtered.map((command, index) => (
            <li key={command.label}>
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => run(command)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors duration-150 ${
                  index === activeIndex
                    ? "bg-accent-wash text-ink"
                    : "text-ink-2"
                }`}
              >
                <span className="font-medium">{command.label}</span>
                <span className="tag text-muted">{command.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
