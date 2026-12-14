"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  text: string;
  /** Words (or parts of the text) to colour with the animated blue gradient */
  highlight?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  delay?: number;
  /** Animate on page load instead of when scrolled into view */
  immediate?: boolean;
};

const container: Variants = {
  hidden: {},
  show: (delay: number) => ({ transition: { staggerChildren: 0.06, delayChildren: delay } }),
};

const word: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 4 },
  show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const GRADIENT =
  "bg-gradient-to-r from-primary via-sky-500 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x";

/**
 * Heading whose words slide up one after another from behind a mask.
 * Screen readers get the plain text once (the animated words are aria-hidden).
 */
export function TextReveal({ text, highlight, as = "h2", id, className, delay = 0, immediate = false }: TextRevealProps) {
  const Tag = motion[as];
  const hl = highlight ? highlight.split(/\s+/) : [];
  const words = text.split(/\s+/);

  // Which word indexes belong to the highlighted phrase
  const hlStart = hl.length ? words.findIndex((_, i) => hl.every((h, j) => words[i + j] === h)) : -1;
  const isHl = (i: number) => hlStart >= 0 && i >= hlStart && i < hlStart + hl.length;

  return (
    <Tag
      id={id}
      className={className}
      variants={container}
      custom={delay}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-40px" } })}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
            <motion.span variants={word} className={cn("inline-block will-change-transform", isHl(i) && GRADIENT)}>
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </Tag>
  );
}
