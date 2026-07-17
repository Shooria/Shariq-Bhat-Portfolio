"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Signature element. A hairline runs behind the content sections (starting
 * below the Hero, which is full-bleed photography and shouldn't be crossed
 * by it); a champagne-gold fill draws itself down that line in step with
 * scroll position, tying Journey, Experience, Achievements and Philosophy
 * into one continuous visual thread.
 */
export default function Thread() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div
      className="thread-track hidden md:block top-[100vh] z-0"
      aria-hidden="true"
    >
      <motion.div className="thread-fill h-full" style={{ scaleY }} />
    </div>
  );
}
