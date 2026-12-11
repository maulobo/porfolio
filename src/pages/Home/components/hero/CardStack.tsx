import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { easing } from "maath";
import * as THREE from "three";
import { cardPose, FLY_TIME } from "./cardPose";

export type StackCard = { title: string; image: string; link: string };

const W = 4.3;
const H = W * 0.75;
const BORDER = 0.07;
const SHADOW = 0.2;
type CardProps = {
  texture: THREE.Texture;
  slot: number;
  flyStart: number | null;
  enterDelay: number;
  reduceMotion: boolean;
};

const Card = ({ texture, slot, flyStart, enterDelay, reduceMotion }: CardProps) => {
  const ref = useRef<THREE.Group>(null);
  const born = useRef<number | null>(null);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    if (born.current === null) born.current = t;
    const flyProgress = flyStart === null ? null : Math.min(1, (t - flyStart) / FLY_TIME);
    const pose = cardPose(slot, flyProgress, reduceMotion);
    target.set(pose.x, pose.y, pose.z);
    const rot = pose.rot;

    // Entrance: each card drops into the pile.
    const since = t - born.current - enterDelay;
    if (!reduceMotion && since < 0) {
      g.position.set(target.x, target.y + 7, target.z);
      return;
    }

    if (reduceMotion) {
      g.position.copy(target);
      g.rotation.z = rot;
      return;
    }
    easing.damp3(g.position, target, 0.16, delta);
    easing.damp(g.rotation, "z", rot, 0.2, delta);
  });

  return (
    <group ref={ref}>
      {/* hard offset shadow, same language as the page cards */}
      <mesh position={[SHADOW, -SHADOW, -0.02]}>
        <planeGeometry args={[W + BORDER * 2, H + BORDER * 2]} />
        <meshBasicMaterial color="#d7ff4f" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[W + BORDER * 2, H + BORDER * 2]} />
        <meshBasicMaterial color="#111111" toneMapped={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
};

type PileProps = {
  cards: StackCard[];
  order: number[];
  flying: { card: number; at: number } | null;
  setFlyingClock: (t: number) => void;
  reduceMotion: boolean;
  onShuffle: () => void;
};

const Pile = ({ cards, order, flying, setFlyingClock, reduceMotion, onShuffle }: PileProps) => {
  const group = useRef<THREE.Group>(null);
  const textures = useTexture(cards.map((c) => c.image));
  useMemo(() => {
    textures.forEach((tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.anisotropy = 4;
    });
  }, [textures]);

  useFrame((state, delta) => {
    setFlyingClock(state.clock.elapsedTime);
    const g = group.current;
    if (!g || reduceMotion) return;
    // The pile tilts toward the cursor.
    easing.damp(g.rotation, "y", state.pointer.x * 0.32, 0.25, delta);
    easing.damp(g.rotation, "x", -state.pointer.y * 0.2, 0.25, delta);
  });

  return (
    <group
      ref={group}
      onClick={(e) => {
        e.stopPropagation();
        onShuffle();
      }}
    >
      {cards.map((card, i) => (
        <Card
          key={card.image}
          texture={textures[i]}
          slot={order.indexOf(i)}
          flyStart={flying && flying.card === i ? flying.at : null}
          enterDelay={0.55 + (cards.length - 1 - order.indexOf(i)) * 0.12}
          reduceMotion={reduceMotion}
        />
      ))}
    </group>
  );
};

type CardStackProps = {
  cards: StackCard[];
  reduceMotion: boolean;
  onTopChange: (index: number) => void;
};

const CardStack = ({ cards, reduceMotion, onTopChange }: CardStackProps) => {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [flying, setFlying] = useState<{ card: number; at: number } | null>(null);
  const clock = useRef(0);

  // Stop rendering when the hero is off screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => onTopChange(order[0]), [order, onTopChange]);

  const shuffle = () => {
    setOrder((prev) => {
      const [top, ...rest] = prev;
      setFlying({ card: top, at: clock.current });
      return [...rest, top];
    });
  };

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 11], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <Pile
          cards={cards}
          order={order}
          flying={flying}
          setFlyingClock={(t) => (clock.current = t)}
          reduceMotion={reduceMotion}
          onShuffle={shuffle}
        />
      </Canvas>
    </div>
  );
};

export default CardStack;
