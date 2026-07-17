"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Signature element. A single hairline runs behind the entire page; a
 * champagne-gold fill draws itself down that line in step with scroll
 * position. It is the visual thread that ties Journey, Experience,
 * Achievements and Philosophy into one continuous relationship — the
 * throughline of the site's whole narrative.
 */
export default function Thread() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div className="thread-track hidden md:block" aria-hidden="true">
      <motion.div className="thread-fill h-full" style={{ scaleY }} />
    </div>
  );
}
