import Reveal from "./Reveal";

export default function Philosophy() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-16 bg-stone/60">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="eyebrow mb-10">Philosophy</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display text-2xl md:text-4xl leading-snug text-charcoal text-balance">
            Every strong number Shariq has produced started as an
            unremarkable conversation, taken seriously. Service isn't a
            department — it's the discipline of noticing what a person
            needs before they've finished asking.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
