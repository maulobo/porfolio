import type { PointerEvent, ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { shadowFor, tiltFromPointer, type HardShadow } from "./hardShadow";
import { focusOutline } from "./pressable";

type BrutalCardProps = {
  as?: "article" | "a";
  href?: string;
  id?: string;
  shadow: HardShadow;
  hoverLift?: boolean;
  tilt?: boolean;
  index?: number;
  className?: string;
  children: ReactNode;
};

const LIFT = 4;
const tiltSpring = { stiffness: 180, damping: 18, mass: 0.5 };

// A card that owns its hard shadow, so the shadow can land after the card
// does, grow on hover and slide opposite to the pointer tilt.
const BrutalCard = ({
  as = "article",
  href,
  id,
  shadow,
  hoverLift = true,
  tilt = false,
  index = 0,
  className,
  children,
}: BrutalCardProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const reveal = useMotionValue(reduceMotion ? 1 : 0);
  const lift = useSpring(0, { stiffness: 400, damping: 30 });
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);
  const boxShadow = useTransform([reveal, lift, rotateX, rotateY], ([r, l, x, y]: number[]) =>
    shadowFor(shadow, { reveal: r, lift: l, rotateX: x, rotateY: y }),
  );

  const canTilt = tilt && !reduceMotion;
  const dropDelay = index * 0.09;

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!canTilt || e.pointerType !== "mouse") return;
    const t = tiltFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
    rotateX.set(t.rotateX);
    rotateY.set(t.rotateY);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const shared = {
    id,
    className,
    style: { boxShadow, rotateX, rotateY, transformPerspective: 900 },
    initial: reduceMotion ? false : { y: -48, rotate: index % 2 ? 2.5 : -2.5, opacity: 0 },
    whileInView: { y: 0, rotate: 0, opacity: 1 },
    viewport: { once: true, amount: 0.25 },
    transition: { type: "spring" as const, stiffness: 260, damping: 20, delay: dropDelay },
    onViewportEnter: () => {
      if (!reduceMotion) animate(reveal, 1, { delay: dropDelay + 0.3, duration: 0.12 });
    },
    whileHover: hoverLift ? { y: -LIFT, transition: { duration: 0.15 } } : undefined,
    onHoverStart: () => hoverLift && lift.set(LIFT),
    onHoverEnd: () => lift.set(0),
    onPointerMove,
    onPointerLeave,
  };

  return as === "a" ? (
    <motion.a href={href} {...shared} className={className ? `${className} ${focusOutline}` : focusOutline}>
      {children}
    </motion.a>
  ) : (
    <motion.article {...shared}>{children}</motion.article>
  );
};

export default BrutalCard;
