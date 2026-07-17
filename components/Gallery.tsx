import Image from "next/image";
import Reveal from "./Reveal";

const photos = [
  {
    src: "/images/portrait-formal.jpg",
    alt: "Shariq Mushtaq Bhat in formal business attire",
    span: "row-span-2",
  },
  {
    src: "/images/portrait-editorial.jpg",
    alt: "Shariq Mushtaq Bhat, editorial full-length portrait",
    span: "row-span-3",
  },
  {
    src: "/images/portrait-lifestyle.jpg",
    alt: "Shariq Mushtaq Bhat in a relaxed outdoor setting",
    span: "row-span-2",
  },
];

export default function Gallery() {
  return (
    <section className="relative py-28 md:py-40 px-6 md:px-16">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Gallery</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-16 md:mb-20 max-w-2xl text-balance">
            Presence, in stillness and in motion.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[10rem]">
          {photos.map((p, i) => (
            <Reveal
              key={p.src}
              delay={i * 0.08}
              className={`relative overflow-hidden group ${p.span} ${
                i === 0 ? "col-span-1" : i === 1 ? "col-span-2 md:col-span-1" : "col-span-1"
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
