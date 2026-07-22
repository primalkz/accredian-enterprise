import { AUDIENCES } from "@/data/content";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";

/** Blue "Who Should Join? / Strategic Skill Enhancement" banner. */
export default function WhoShouldJoin() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-12 text-white sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-brand-400/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80">
                Who Should Join?
              </p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                Strategic Skill Enhancement
              </h2>
              <p className="mt-4 max-w-sm text-sm text-white/80">
                Purpose-built learning tracks for every stage of the professional
                journey — from first job to boardroom.
              </p>
            </div>

            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {AUDIENCES.map((audience, index) => (
                <Reveal key={audience.title} delay={index * 90}>
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15 backdrop-blur">
                      <Icon name={audience.icon} className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">{audience.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {audience.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
