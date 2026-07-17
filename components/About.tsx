import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-6 md:px-16">
      <div className="max-w-editorial mx-auto grid md:grid-cols-12 gap-12 md:gap-8 items-center">
        <div className="md:col-span-5 relative">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto md:mx-0">
              <Image
                src="/images/portrait-editorial.jpg"
                alt="Shariq Mushtaq Bhat, editorial portrait"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-champagne -z-10 hidden md:block" />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal delay={0.1}>
            <p className="eyebrow mb-6">About</p>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-charcoal mb-8 text-balance">
              A career built on people, before it was ever built on a title.
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="space-y-5 max-w-xl">
            <p className="font-body text-charcoal/75 leading-relaxed">
              Shariq's work has always sat closer to people than to product.
              Across three organisations — from a remote commercial desk
              serving clients in Toronto, to a regional leadership seat
              covering Uttarakhand — the constant has been the same: read
              what a client actually needs, build the kind of trust that
              survives a hard quarter, and lead a team the way you would want
              to be led.
            </p>
            <p className="font-body text-charcoal/75 leading-relaxed">
              That instinct for service, presentation and long-term
              relationships is what now points him toward hospitality. He
              hasn't worked inside a hotel — he's spent years learning, from
              the commercial side, exactly what earns a client's loyalty.
              A CPD-accredited Diploma in Hospitality Management has been the
              formal next step; the informal preparation has been underway
              since his first client call.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
