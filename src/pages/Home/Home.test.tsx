import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import Home from "./Home";

vi.mock("../../components/common/transitionAnimate/TransitionAnimate", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));
// jsdom has no WebGL.
vi.mock("./components/hero/CardStack", () => ({ default: () => null }));

// The setup's matchMedia mock never matches: a narrow screen with a coarse pointer.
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

  it("does not make headline blocks draggable without a fine pointer", () => {
    const { container } = renderHome();
    expect(container.querySelector("h1 [draggable], h1 .cursor-grab")).toBeNull();
  });
});
