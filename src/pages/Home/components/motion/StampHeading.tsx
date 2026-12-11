import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type StampHeadingProps = {
  className?: string;
  barColor?: string;
  children: ReactNode;
};

const viewport = { once: true, margin: "-80px" } as const;

// Section heading that lands like a stamp: a short accelerating hit,
// then a hard bar slides out underneath once the impact is over.
const StampHeading = ({ className, barColor = "#ff2bf9", children }: StampHeadingProps) => {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.h2
      initial={reduceMotion ? false : { opacity: 0, scale: 1.06, rotate: -1.2 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={viewport}
      transition={{ duration: 0.16, ease: [0.7, 0, 0.84, 0] }}
      className={className}
    >
      {children}
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ delay: 0.22, duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundColor: barColor }}
        className="mt-[0.18em] block h-[0.12em] min-h-1 w-[2.4em] origin-left"
      />
    </motion.h2>
  );
};

export default StampHeading;
