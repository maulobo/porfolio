import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "./Home";

vi.mock("../../components/common/transitionAnimate/TransitionAnimate", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));
// jsdom has no WebGL.
vi.mock("./components/hero/CardStack", () => ({ default: () => null }));

// The setup's matchMedia mock never matches: a narrow screen with a coarse pointer.
const defaultMatchMedia = window.matchMedia;
afterEach(() => {
  window.matchMedia = defaultMatchMedia;
});

const matchOnly = (...queries: string[]) => {
  window.matchMedia = ((query: string) => ({
    ...defaultMatchMedia(query),
    matches: queries.includes(query),
  })) as typeof window.matchMedia;
};

// framer-motion sets touch-action: none on draggable elements.
const draggableBlocks = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>("h1 span")].filter((el) => el.style.touchAction === "none");

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

describe("Home", () => {
  it("renders the hero headline with its full text", () => {
    renderHome();
    expect(
      screen.getByRole("heading", { level: 1, name: "Software a medida. Diseño con identidad." }),
    ).toBeInTheDocument();
  });

  it("renders every section heading", () => {
    renderHome();
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(7);
  });

  it("shows the static pile and not the 3D canvas on narrow screens", () => {
    const { container } = renderHome();
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelectorAll('section img[alt=""]').length).toBeGreaterThanOrEqual(3);
  });

  // renderToString shows the first paint, before any effect runs.
  it("paints no static pile on wide screens, even before effects run", () => {
    matchOnly("(min-width: 1024px)");
    const html = renderToString(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(html).not.toContain("banner-confluencia.webp");
  });

  it("does not make headline blocks draggable without a fine pointer", () => {
    const { container } = renderHome();
    expect(draggableBlocks(container)).toHaveLength(0);
  });

  it("makes the headline blocks draggable with a mouse", () => {
    matchOnly("(pointer: fine)");
    const { container } = renderHome();
    expect(draggableBlocks(container)).toHaveLength(4);
  });

  // The site draws its own cursor (MaskCursor) and hides the native one.
  it("keeps the site cursor over draggable headline blocks", () => {
    matchOnly("(pointer: fine)");
    const { container } = renderHome();
    expect(container.querySelector("h1 .cursor-grab, h1 .active\\:cursor-grabbing")).toBeNull();
  });
});
