const DEPTH_STEP = 0.34;
export const FLY_TIME = 0.7;

// Fixed, slightly irregular fan so the pile looks dropped, not aligned.
const scatter = [
  { x: 0, y: 0, r: -0.03 },
  { x: 0.22, y: 0.16, r: 0.06 },
  { x: -0.2, y: 0.3, r: -0.08 },
  { x: 0.3, y: 0.44, r: 0.1 },
  { x: -0.12, y: 0.58, r: -0.05 },
  { x: 0.16, y: 0.72, r: 0.07 },
];

export type CardPose = { x: number; y: number; z: number; rot: number };

// Where a card in `slot` should be. `flyProgress` (0..1) is how far it is
// through the shuffle swing, or null when it is not being shuffled.
export const cardPose = (slot: number, flyProgress: number | null, reduceMotion: boolean): CardPose => {
  const s = scatter[slot % scatter.length];
  const pose = { x: s.x, y: s.y - 0.36, z: -slot * DEPTH_STEP, rot: s.r };

  // Shuffle: the card that went to the back swings out to the side first.
  // Under reduced motion it just moves to the back.
  if (!reduceMotion && flyProgress !== null && flyProgress < 1) {
    const arc = Math.sin(flyProgress * Math.PI);
    pose.x += arc * 2.9;
    pose.y += arc * 0.7;
    pose.rot += arc * 0.5;
  }
  return pose;
};
