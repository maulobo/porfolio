import { describe, expect, it } from "vitest";
import { pressable } from "./pressable";

describe("pressable", () => {
  // The browser's default ring disappears against black borders and hard shadows.
  it("draws the site's pink focus outline for keyboard users", () => {
    expect(pressable.split(" ")).toEqual(
      expect.arrayContaining(["focus-visible:outline-2", "focus-visible:outline-offset-4", "focus-visible:outline-brand-pink"]),
    );
  });
});
