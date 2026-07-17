"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

/**
 * Animates a stat like "110%+" or "50+" by counting the numeric portion up
 * from zero once it scrolls into view, then re-appending any non-numeric
 * characters (%, +) exactly as authored.
 */
export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/^[0-9.]+/, "");
  const isNumeric = !Number.isNaN(numeric);

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 90, damping: 22 });

  useEffect(() => {
    if (isInView && isNumeric) motionValue.set(numeric);
  }, [isInView, isNumeric, numeric, motionValue]);

  useEffect(() => {
    if (!isNumeric) return;
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
    });
    return unsub;
  }, [spring, suffix, isNumeric]);

  if (!isNumeric) {
    return <span ref={ref}>{value}</span>;
  }

  return <span ref={ref}>0{suffix}</span>;
}
