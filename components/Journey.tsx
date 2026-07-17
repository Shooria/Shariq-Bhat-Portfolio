import Reveal from "./Reveal";
import { journey } from "@/lib/data";

export default function Journey() {
  return (
    <section id="journey" className="relative py-28 md:py-40 px-6 md:px-16 bg-stone/60">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Journey</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-16 md:mb-24 max-w-2xl text-balance">
            The line from commerce to hospitality, in four moments.
          </h2>
        </Reveal>

        <div className="relative">
          <div className="hidden md:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-warm-grey" />
          <ul className="space-y-14 md:space-y-20">
            {journey.map((j, i) => (
              <Reveal key={j.year} delay={i * 0.08}>
                <li className="md:grid md:grid-cols-[7.5rem_1fr] md:gap-8 relative">
                  <div className="flex items-center gap-4 md:block mb-3 md:mb-0">
                    <span className="font-display text-2xl md:text-3xl text-champagne">
                      {j.year}
                    </span>
                    <span className="hidden md:block absolute left-[7.35rem] top-2 w-2.5 h-2.5 rounded-full bg-champagne -translate-x-1/2" />
                  </div>
                  <div className="md:pl-6">
                    <h3 className="font-display text-xl md:text-2xl text-charcoal mb-2">
                      {j.title}
                    </h3>
                    <p className="font-body text-charcoal/70 leading-relaxed max-w-xl">
                      {j.detail}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
