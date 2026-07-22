import { CAT_STEPS } from "@/data/content";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

/** The C-A-T (Concept, Application, Tools) learning framework. */
export default function CatFramework() {
  return (
    <section id="cat" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The {x}"
          highlight="CAT Framework"
          subtitle="Our Proven Approach to {x}"
          subtitleHighlight="Learning Excellence"
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* dotted connector between the three rings (desktop only) */}
          <div
            className="absolute left-[16%] right-[16%] top-16 hidden border-t-2 border-dashed border-brand-300 md:block"
            aria-hidden
          />
          <div className="grid gap-10 md:grid-cols-3">
            {CAT_STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 130} className="text-center">
                <div className="relative mx-auto grid h-32 w-32 place-items-center rounded-full border-2 border-brand-200 bg-white shadow-lg shadow-brand-600/10 transition-transform duration-300 hover:scale-105">
                  <span className="absolute -top-2 -right-2 grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {step.title.charAt(0)}
                  </span>
                  <Icon
                    name={step.icon}
                    className="h-12 w-12 text-brand-600"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold text-ink-900">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[220px] text-sm text-ink-500">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
