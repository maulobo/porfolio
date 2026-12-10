import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";

// Words of the headline, one block each, grouped by line.
const lines = [
  ["Software", "a medida."],
  ["Diseño", "con identidad."],
];

// A small fixed tilt per block, so the set reads as stamped by hand.
const tilts = [-2.2, 1.4, 1.8, -1.2];

const PUSH_RADIUS = 190;
const PUSH_FORCE = 34;

type BlockProps = {
  word: string;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  reduceMotion: boolean;
  canDrag: boolean;
};

const Block = ({ word, index, pointerX, pointerY, reduceMotion, canDrag }: BlockProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const pushX = useMotionValue(0);
  const pushY = useMotionValue(0);
  const x = useSpring(pushX, { stiffness: 220, damping: 16, mass: 0.6 });
  const y = useSpring(pushY, { stiffness: 220, damping: 16, mass: 0.6 });

  // Blocks lean away from the cursor when it comes close.
  useEffect(() => {
    if (reduceMotion) return;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - pointerX.get();
      const dy = r.top + r.height / 2 - pointerY.get();
      const dist = Math.hypot(dx, dy);
      const reach = PUSH_RADIUS + r.width / 4;
      if (dist > reach || dist === 0) {
        pushX.set(0);
        pushY.set(0);
        return;
      }
      const strength = (1 - dist / reach) * PUSH_FORCE;
      pushX.set((dx / dist) * strength);
      pushY.set((dy / dist) * strength);
    };
    const offX = pointerX.on("change", update);
    const offY = pointerY.on("change", update);
    return () => {
      offX();
      offY();
    };
  }, [pointerX, pointerY, pushX, pushY, reduceMotion]);

  const tilt = tilts[index % tilts.length];
  const dropDelay = 0.15 + index * 0.13;

  return (
    <motion.span ref={ref} style={{ x, y }} className="inline-block">
      <motion.span
        drag={canDrag}
        dragSnapToOrigin
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 380, bounceDamping: 14 }}
        initial={
          reduceMotion
            ? false
            : { y: -520, rotate: tilt * 5, boxShadow: "0px 0px 0px #d7ff4f" }
        }
        animate={{ y: 0, rotate: tilt, boxShadow: "7px 7px 0px #d7ff4f" }}
        transition={{
          y: { type: "spring", stiffness: 210, damping: 17, delay: dropDelay },
          rotate: { type: "spring", stiffness: 160, damping: 12, delay: dropDelay },
          boxShadow: { duration: 0.12, delay: reduceMotion ? 0 : dropDelay + 0.42 },
        }}
        whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.02 }}
        whileDrag={{ scale: 1.05, rotate: tilt * 2, boxShadow: "12px 12px 0px #ff2bf9", zIndex: 20 }}
        className={`relative inline-block select-none bg-[#f3f0e8] px-[0.18em] pb-[0.06em] pt-[0.02em] text-[#111111] ${
          canDrag ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        {word}
      </motion.span>
    </motion.span>
  );
};

const HeroHeadline = () => {
  const reduceMotion = useReducedMotion() ?? false;
  const pointerX = useMotionValue(-9999);
  const pointerY = useMotionValue(-9999);
  // Dragging only makes sense with a mouse; on touch it would steal the scroll.
  const [finePointer] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const canDrag = finePointer && !reduceMotion;

  useEffect(() => {
    if (reduceMotion) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pointerX, pointerY, reduceMotion]);

  let index = 0;
  return (
    <h1 aria-label="Software a medida. Diseño con identidad." className="flex flex-col items-start gap-[0.22em] text-5xl font-semibold leading-none tracking-tight md:text-7xl lg:text-[5.4rem]">
      {lines.map((line) => (
        <span key={line.join(" ")} aria-hidden="true" className="flex flex-wrap gap-x-[0.28em] gap-y-[0.22em]">
          {line.map((word) => {
            const i = index++;
            return (
              <Block
                key={word}
                word={word}
                index={i}
                pointerX={pointerX}
                pointerY={pointerY}
                reduceMotion={reduceMotion}
                canDrag={canDrag}
              />
            );
          })}
        </span>
      ))}
    </h1>
  );
};

export default HeroHeadline;
