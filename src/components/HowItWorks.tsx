import { DELIVERY_STEPS } from "@/data/content";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        title="How We {x} That Matter?"
        highlight="Deliver Results"
        subtitle="A Structured Three-Step Approach to {x}"
        subtitleHighlight="Skill Development"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {DELIVERY_STEPS.map((step, index) => (
          <Reveal key={step.title} delay={index * 110}>
            <article className="relative h-full rounded-2xl border-l-4 border-brand-600 bg-gradient-to-br from-brand-50 to-white p-6 pt-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
              <span className="absolute left-6 top-0 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border-2 border-brand-600 bg-white text-sm font-bold text-brand-600">
                {index + 1}
              </span>
              <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                <Icon name={step.icon} className="h-6 w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {step.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
