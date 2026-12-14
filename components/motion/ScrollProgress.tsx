"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin blue bar across the top of the window that fills as you scroll the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-primary via-sky-400 to-primary"
      style={{ scaleX }}
    />
  );
}
