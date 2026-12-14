"use client";

import { motion, useReducedMotion } from "framer-motion";

// Reveal
// Wrap any block in <Reveal> and it fades + slides up the first time it
// scrolls into view. Use `delay` to stagger a list (e.g. delay={i * 0.08}).
//
// It respects the visitor's "reduce motion" setting: if that's on, the
// content simply appears with no movement.
type RevealProps = {
  children: React.ReactNode;
  delay?: number; // seconds to wait before animating (for staggering)
  y?: number; // how far up it slides, in pixels
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      // Start hidden and shifted down (unless reduced motion is requested).
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      // Animate to visible when the element enters the viewport.
      whileInView={{ opacity: 1, y: 0 }}
      // `once: true` = animate a single time, not every time it scrolls by.
      // `margin` triggers slightly before it's fully on screen.
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
