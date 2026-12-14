"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

const parent: Variants = {
  hidden: {},
  show: (gap: number) => ({ transition: { staggerChildren: gap } }),
};

const child: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

type StaggerProps = HTMLMotionProps<"div"> & { gap?: number; as?: "div" | "ul" };

/** Container whose StaggerItem children animate in one after another when scrolled into view. */
export function Stagger({ gap = 0.1, as = "div", children, ...props }: StaggerProps) {
  const Comp = (as === "ul" ? motion.ul : motion.div) as typeof motion.div;
  return (
    <Comp variants={parent} custom={gap} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} {...props}>
      {children}
    </Comp>
  );
}

type ItemProps = HTMLMotionProps<"div"> & { as?: "div" | "li" };

export function StaggerItem({ as = "div", children, ...props }: ItemProps) {
  const Comp = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <Comp variants={child} {...props}>
      {children}
    </Comp>
  );
}
