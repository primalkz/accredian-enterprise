import Image from "next/image";
import { SEGMENTS } from "@/data/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Segmentation() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        title="Tailored {x}"
        highlight="Course Segmentation"
        subtitle="Explore {x} Designed to Address Every Professional Focus"
        subtitleHighlight="Custom-fit Courses"
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SEGMENTS.map((segment, index) => (
          <Reveal key={segment.title} delay={index * 100}>
            <article className="group h-full overflow-hidden rounded-2xl border border-ink-500/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={segment.image}
                  alt={segment.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-base font-bold text-brand-600">{segment.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">
                  {segment.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
