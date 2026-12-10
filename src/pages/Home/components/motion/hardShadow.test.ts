import { describe, expect, it } from "vitest";
import { shadowFor, tiltFromPointer } from "./hardShadow";

describe("shadowFor", () => {
  const base = { x: 10, y: 10, color: "#111111" };

  it("returns the resting shadow", () =>
    expect(shadowFor(base, { reveal: 1, lift: 0, rotateX: 0, rotateY: 0 })).toBe("10px 10px 0px #111111"));

  it("grows with lift", () =>
    expect(shadowFor(base, { reveal: 1, lift: 4, rotateX: 0, rotateY: 0 })).toBe("14px 14px 0px #111111"));

  it("is flat before reveal", () =>
    expect(shadowFor(base, { reveal: 0, lift: 0, rotateX: 0, rotateY: 0 })).toBe("0px 0px 0px #111111"));

  it("shifts opposite to the tilt", () =>
    expect(shadowFor(base, { reveal: 1, lift: 0, rotateX: 5, rotateY: 5 })).toBe("6px 14px 0px #111111"));
});

describe("tiltFromPointer", () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };

  it("is flat at the center", () => expect(tiltFromPointer(100, 50, rect)).toEqual({ rotateX: -0, rotateY: 0 }));

  it("turns toward the right edge", () => expect(tiltFromPointer(200, 50, rect).rotateY).toBe(6));

  it("leans back at the top edge", () => expect(tiltFromPointer(100, 0, rect).rotateX).toBe(6));

  it("clamps outside the card", () => expect(tiltFromPointer(900, 50, rect).rotateY).toBe(6));
});
