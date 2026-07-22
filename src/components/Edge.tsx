import { EDGE_ITEMS } from "@/data/content";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

/**
 * "The Accredian Edge" — on the reference site this is a horizontal chain of
 * circular icons with labels alternating above/below. Recreated as a
 * connected timeline on desktop and a simple card grid on mobile.
 */
export default function Edge() {
  return (
    <section id="edge" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        title="The {x}"
        highlight="Accredian Edge"
        subtitle="Key Aspects of {x}"
        subtitleHighlight="Our Strategic Training"
      />

      {/* Desktop: dotted connector behind alternating items */}
      <div className="relative mt-16 hidden lg:block">
        <div
          className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-brand-200"
          aria-hidden
        />
        <ol className="relative grid grid-cols-7 gap-4">
          {EDGE_ITEMS.map((item, index) => {
            const isTop = index % 2 === 0;
            return (
              <li key={item.title} className="flex flex-col items-center">
                <Reveal
                  delay={index * 90}
                  className={`flex w-full flex-col items-center gap-4 ${
                    isTop ? "" : "flex-col-reverse"
                  }`}
                >
                  <div
                    className={`text-center ${isTop ? "" : "translate-y-0"} min-h-[96px]`}
                  >
                    <h3 className="text-sm font-bold text-ink-900">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                      {item.description}
                    </p>
                  </div>
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-lg shadow-brand-600/30 ring-4 ring-white transition-transform hover:scale-110">
                    <Icon name={item.icon} className="h-7 w-7" strokeWidth={1.8} />
                  </div>
                  <div className="min-h-[96px]" aria-hidden />
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile / tablet: card grid */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
        {EDGE_ITEMS.map((item, index) => (
          <Reveal key={item.title} delay={index * 60}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-ink-500/10 bg-white p-5 shadow-sm">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink-900">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
