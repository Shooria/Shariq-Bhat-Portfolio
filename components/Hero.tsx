"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { contact } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col md:flex-row items-stretch overflow-hidden"
    >
      <div className="flex-1 flex flex-col justify-center px-6 md:px-16 pt-32 pb-16 md:py-0 order-2 md:order-1">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="eyebrow mb-6"
        >
          Portfolio — 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.1 }}
          className="font-display font-normal text-charcoal text-[3.25rem] leading-[1.02] md:text-display-lg text-balance mb-8"
        >
          Shariq Mushtaq
          <br />
          Bhat
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="mb-8"
        >
          <p className="font-body text-lg md:text-xl text-charcoal/80">
            Commercial Professional
          </p>
          <p className="font-body text-lg md:text-xl text-champagne italic font-display">
            Transitioning into Luxury Hospitality
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
          className="font-body text-base md:text-lg text-charcoal/70 max-w-md leading-relaxed mb-12"
        >
          A career built on reading people, earning trust, and closing the
          distance between a brand and the client it serves — now finding its
          natural home in hospitality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.55 }}
          className="flex flex-wrap items-center gap-6"
        >
          <a
            href={contact.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow border border-charcoal/30 px-7 py-4 hover:bg-charcoal hover:text-ivory transition-colors duration-400"
          >
            Resume
          </a>
          <a
            href={contact.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow border border-charcoal/30 px-7 py-4 hover:bg-charcoal hover:text-ivory transition-colors duration-400"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="eyebrow text-champagne hover:text-charcoal transition-colors duration-300"
          >
            Contact →
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease }}
        className="relative flex-1 min-h-[55vh] md:min-h-screen order-1 md:order-2"
      >
        <Image
          src="/images/portrait-formal.jpg"
          alt="Shariq Mushtaq Bhat, portrait"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover" style={{ objectPosition: "50% 15%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ivory/20 via-transparent to-transparent" />
      </motion.div>
    </section>
  );
}
