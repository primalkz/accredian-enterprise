import { PARTNERS } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";

/**
 * Partner logos rendered as styled wordmarks (no trademark image assets),
 * scrolling in an infinite marquee. The list is duplicated so the
 * -50% translate loop is seamless.
 */
export default function Partners() {
  const looped = [...PARTNERS, ...PARTNERS];

  return (
    <section id="clients" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Proven {x}"
          highlight="Partnerships"
          subtitle="Successful Collaborations With the {x}"
          subtitleHighlight="Industry's Best"
        />
      </div>

      <div
        className="relative mt-12 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="marquee-track flex items-center gap-6 pr-6">
          {looped.map((partner, index) => (
            <span
              key={`${partner}-${index}`}
              className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-ink-500/10 bg-white text-xl font-bold tracking-wide text-ink-500 shadow-sm transition-colors hover:text-brand-600"
              aria-hidden={index >= PARTNERS.length}
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
