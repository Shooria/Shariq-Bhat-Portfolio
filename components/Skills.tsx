import Reveal from "./Reveal";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section className="relative py-28 md:py-40 px-6 md:px-16">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Core Strengths</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-16 md:mb-20 max-w-2xl text-balance">
            The commercial skill set, translated for hospitality.
          </h2>
        </Reveal>

        <div className="flex flex-wrap gap-x-4 gap-y-4">
          {skills.map((s, i) => (
            <Reveal key={s} delay={i * 0.03} y={12}>
              <span className="inline-block font-body text-sm md:text-base text-charcoal/80 border border-warm-grey px-5 py-3 hover:border-champagne hover:text-champagne transition-colors duration-300">
                {s}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
