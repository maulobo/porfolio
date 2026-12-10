import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { afterEach, describe, expect, it, vi } from "vitest";
import BrutalCard from "./BrutalCard";

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: vi.fn(() => false),
}));

afterEach(() => vi.mocked(useReducedMotion).mockReturnValue(false));

const shadow = { x: 10, y: 10, color: "#111111" };

// Pointer events in jsdom carry no geometry; give the card a real box.
const withBox = (el: HTMLElement) => {
  el.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
  return el;
};

const rotatedY = (el: HTMLElement) => /rotateY\((?!0deg\))[^)]+\)/.test(el.style.transform);

describe("BrutalCard", () => {
  it("renders a link card with its href and id", () => {
    render(
      <BrutalCard as="a" href="/servicios/web" id="servicios-web" shadow={shadow}>
        Web
      </BrutalCard>,
    );
    const link = screen.getByRole("link", { name: "Web" });
    expect(link).toHaveAttribute("href", "/servicios/web");
    expect(link).toHaveAttribute("id", "servicios-web");
  });

  it("gives link cards the site's pink focus outline", () => {
    render(
      <BrutalCard as="a" href="/servicios/web" shadow={shadow} className="p-6">
        Web
      </BrutalCard>,
    );
    const classes = screen.getByRole("link", { name: "Web" }).className.split(" ");
    expect(classes).toEqual(expect.arrayContaining(["p-6", "focus-visible:outline-2", "focus-visible:outline-brand-pink"]));
  });

  it("renders as an article by default", () => {
    render(<BrutalCard shadow={shadow}>Card</BrutalCard>);
    expect(screen.getByRole("article")).toHaveTextContent("Card");
  });

  it("is fully visible with its resting shadow under reduced motion", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<BrutalCard shadow={shadow}>Card</BrutalCard>);
    const card = screen.getByRole("article");
    expect(card).not.toHaveStyle({ opacity: "0" });
    expect(card.style.boxShadow).toBe("10px 10px 0px #111111");
  });

  it("tilts toward a mouse pointer", async () => {
    render(
      <BrutalCard tilt shadow={shadow}>
        Card
      </BrutalCard>,
    );
    const card = withBox(screen.getByRole("article"));
    fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 200, clientY: 50 });
    await waitFor(() => expect(rotatedY(card)).toBe(true));
  });

  it("does not tilt for touch pointers", async () => {
    render(
      <BrutalCard tilt shadow={shadow}>
        Card
      </BrutalCard>,
    );
    const card = withBox(screen.getByRole("article"));
    fireEvent.pointerMove(card, { pointerType: "touch", clientX: 200, clientY: 50 });
    await new Promise((r) => setTimeout(r, 300));
    expect(rotatedY(card)).toBe(false);
  });
});
