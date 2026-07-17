import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40 px-6 md:px-16">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Experience</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-16 md:mb-24 max-w-2xl text-balance">
            Three roles. One consistent way of working.
          </h2>
        </Reveal>

        <div className="space-y-16 md:space-y-24">
          {experience.map((role, i) => (
            <Reveal key={role.id} delay={i * 0.06}>
              <article className="grid md:grid-cols-12 gap-6 md:gap-10 pb-16 md:pb-24 border-b hairline last:border-b-0">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-3 mb-4 text-champagne">
                    <Briefcase size={18} strokeWidth={1.5} />
                    <span className="eyebrow">{role.period}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-charcoal mb-2 text-balance">
                    {role.role}
                  </h3>
                  <p className="font-body text-charcoal/60 text-sm">{role.org}</p>
                  <p className="font-body text-charcoal/40 text-sm">{role.location}</p>
                </div>

                <div className="md:col-span-8">
                  <ul className="space-y-4">
                    {role.points.map((p, idx) => (
                      <li
                        key={idx}
                        className="font-body text-charcoal/75 leading-relaxed pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2.5 before:h-px before:bg-champagne"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                  {"achievement" in role && role.achievement && (
                    <p className="mt-6 font-display italic text-lg text-champagne">
                      {role.achievement}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
