export type HardShadow = { x: number; y: number; color: string };

export type ShadowState = { reveal: number; lift: number; rotateX: number; rotateY: number };

// How far the shadow slides per degree of tilt, opposite to the tilt.
const TILT_SHIFT = 0.8;

export const shadowFor = (base: HardShadow, { reveal, lift, rotateX, rotateY }: ShadowState): string => {
  const x = Math.round((base.x + lift) * reveal - rotateY * TILT_SHIFT);
  const y = Math.round((base.y + lift) * reveal + rotateX * TILT_SHIFT);
  return `${x}px ${y}px 0px ${base.color}`;
};

const clamp = (v: number) => Math.min(0.5, Math.max(-0.5, v));

export const tiltFromPointer = (
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  max = 6,
): { rotateX: number; rotateY: number } => {
  const nx = clamp((clientX - rect.left) / rect.width - 0.5);
  const ny = clamp((clientY - rect.top) / rect.height - 0.5);
  return { rotateX: -ny * 2 * max, rotateY: nx * 2 * max };
};
