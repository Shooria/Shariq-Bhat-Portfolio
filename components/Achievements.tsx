import { Award } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { achievements, recognitions } from "@/lib/data";

export default function Achievements() {
  return (
    <section className="relative py-28 md:py-40 px-6 md:px-16 bg-charcoal text-ivory">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Achievements</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl mb-16 md:mb-24 max-w-2xl text-balance">
            Results, held to the same standard as the relationships behind them.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-20 md:mb-28">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.08}>
              <div className="border-t border-champagne/40 pt-6">
                <p className="font-display text-4xl md:text-5xl text-champagne-light mb-3">
                  <Counter value={a.stat} />
                </p>
                <p className="font-body text-sm uppercase tracking-wide text-ivory/90 mb-2">
                  {a.label}
                </p>
                <p className="font-body text-sm text-ivory/50 leading-relaxed">
                  {a.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex items-center gap-3 mb-8 text-champagne-light">
            <Award size={18} strokeWidth={1.5} />
            <span className="eyebrow">Recognition</span>
          </div>
        </Reveal>
        <ul className="grid md:grid-cols-3 gap-6">
          {recognitions.map((r, i) => (
            <Reveal key={r} delay={i * 0.06}>
              <li className="font-body text-ivory/70 leading-relaxed border-l border-champagne/40 pl-5">
                {r}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
