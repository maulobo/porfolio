import { render, screen } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { afterEach, describe, expect, it, vi } from "vitest";
import StampHeading from "./StampHeading";

// ESM namespaces can't be spied on, so the hook is mocked at module level.
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: vi.fn(() => false),
}));

afterEach(() => vi.mocked(useReducedMotion).mockReturnValue(false));

describe("StampHeading", () => {
  it("renders a level-2 heading with its text as the accessible name", () => {
    render(<StampHeading>Manifiesto</StampHeading>);
    expect(screen.getByRole("heading", { level: 2, name: "Manifiesto" })).toBeInTheDocument();
  });

  it("hides the decorative bar from assistive tech", () => {
    const { container } = render(<StampHeading barColor="#111111">Manifiesto</StampHeading>);
    expect(container.querySelector('h2 > span[aria-hidden="true"]')).toHaveStyle({ backgroundColor: "#111111" });
  });

  it("starts fully visible when the user prefers reduced motion", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<StampHeading>Manifiesto</StampHeading>);
    expect(screen.getByRole("heading", { level: 2 })).not.toHaveStyle({ opacity: "0" });
  });
});
