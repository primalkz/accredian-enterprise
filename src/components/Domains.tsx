import { DOMAINS } from "@/data/content";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Domains() {
  return (
    <section className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our {x}"
          highlight="Domain Expertise"
          subtitle="{x} Designed to Fuel Innovation"
          subtitleHighlight="Specialized Programs"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {DOMAINS.map((domain, index) => (
            <Reveal
              key={domain.title}
              delay={index * 70}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
            >
              <article className="group h-full rounded-2xl border border-ink-500/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={domain.icon} className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink-900">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {domain.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
