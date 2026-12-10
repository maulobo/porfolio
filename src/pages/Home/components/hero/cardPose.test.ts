import { describe, expect, it } from "vitest";
import { cardPose } from "./cardPose";

describe("cardPose", () => {
  it("swings the shuffled card out to the side mid-flight", () => {
    expect(cardPose(5, 0.5, false).x).toBeGreaterThan(cardPose(5, null, false).x + 2);
  });

  it("keeps the shuffled card still when the user prefers reduced motion", () => {
    expect(cardPose(5, 0.5, true)).toEqual(cardPose(5, null, true));
  });
});
