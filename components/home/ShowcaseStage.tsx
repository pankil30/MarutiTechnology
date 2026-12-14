"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Scroll-linked stage for the phone showcase. While the section scrolls into view,
 * the big "Mobile App" word glides in from the right and settles in the centre,
 * and the phone rises from below into place.
 */
export function ShowcaseStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // 0 when the top of the stage reaches the bottom of the screen, 1 when the stage's centre reaches the centre
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  const textX = useTransform(progress, [0, 1], ["75%", "0%"]);
  const textOpacity = useTransform(progress, [0, 0.35, 1], [0, 1, 1]);
  const phoneY = useTransform(progress, [0, 1], [320, 0]);
  const phoneOpacity = useTransform(progress, [0, 0.4], [0, 1]);

  return (
    <div ref={ref} className="relative mt-14 flex justify-center">
      {/* the wrapper centres the word; the motion layer only moves it sideways */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
        <motion.p
          style={reduce ? undefined : { x: textX, opacity: textOpacity }}
          className="select-none whitespace-nowrap text-[clamp(4.5rem,17vw,15rem)] font-extrabold leading-none tracking-tight text-primary/[0.07]"
        >
          Mobile App
        </motion.p>
      </div>

      <motion.div style={reduce ? undefined : { y: phoneY, opacity: phoneOpacity }} className="relative">
        {children}
      </motion.div>
    </div>
  );
}
