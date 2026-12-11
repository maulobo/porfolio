# Home "imprenta brutalista" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the approved brutalist hero prototype to the rest of the home: stamped section headings, cards dealt into place with their hard shadow, pointer tilt on the two lead card grids, and pressable CTAs.

**Architecture:** Three small shared primitives under `src/pages/Home/components/motion/` (pure shadow/tilt math, `StampHeading`, `BrutalCard`) plus a `pressable` class constant. `BrutalCard` owns each card's hard shadow as a framer-motion value, because inline shadow from an animation would otherwise override the Tailwind `hover:shadow-[…]` classes. Sections swap their `motion.h2`/`article` markup for these primitives; content and copy stay as they are.

**Tech Stack:** React 19, TypeScript, Tailwind v4, framer-motion 12, Vitest + Testing Library (jsdom). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-10-home-imprenta-design.md`

## Global Constraints

- No new dependencies (framer-motion, @react-three/fiber, drei, maath are already installed).
- No continuously running motion outside the hero; every section entrance runs once (`viewport={{ once: true }}`).
- `prefers-reduced-motion`: everything renders visible and static (no entrance, no tilt, no drag).
- 3D only at ≥1024px, loaded after the headline, paused off screen (already true in the hero prototype; keep it).
- Brand colors: ink `#111111`, paper `#f3f0e8`, lime `#d7ff4f`, magenta `#ff2bf9`, white `#ffffff`.
- Copy and section content do not change.
- Keep the global link fix in `src/index.css` (`a` inherits color inside `@layer base`).

## Review Focus

- Reduced motion: no heading or card may start hidden (opacity 0 / offset) and wait for an animation that never runs — test in Task 2 and Task 3.
- Anchor jumps: Capabilities cards keep their `id`s (`servicios-web`, `servicios-software`, …) used by the navbar; a jump straight to one must show it — test in Task 3 (id passes through) and verify in Task 5.
- Touch devices: tilt reacts to mouse only, and hero blocks must not be draggable on touch, or the headline hijacks vertical scroll — test in Task 3 (pointerType) and Task 4 (drag gated by `(pointer: fine)`).
- Keyboard: EntryPoints cards stay real `<a href>` links, focusable, with visible focus — test in Task 3.
- jsdom / browsers without IntersectionObserver: sections must render without throwing — covered by the Home smoke test in Task 4.

---

### Task 1: Shadow and tilt math + pressable class

**Files:**
- Create: `src/pages/Home/components/motion/hardShadow.ts`
- Create: `src/pages/Home/components/motion/pressable.ts`
- Test: `src/pages/Home/components/motion/hardShadow.test.ts`

**Interfaces:**
- Produces:
  - `type HardShadow = { x: number; y: number; color: string }`
  - `type ShadowState = { reveal: number; lift: number; rotateX: number; rotateY: number }`
  - `shadowFor(base: HardShadow, state: ShadowState): string` → `"<x>px <y>px 0px <color>"`, where `x = round((base.x + lift) * reveal - rotateY * 0.8)`, `y = round((base.y + lift) * reveal + rotateX * 0.8)`.
  - `tiltFromPointer(clientX: number, clientY: number, rect: { left: number; top: number; width: number; height: number }, max?: number): { rotateX: number; rotateY: number }` — `max` defaults to `6`; normalized `nx, ny ∈ [-0.5, 0.5]` clamped; `rotateY = nx * 2 * max`, `rotateX = -ny * 2 * max`.
  - `pressable: string` — the class string currently inlined in `HeroSection.tsx` (`pressable` const), moved here unchanged.

- [ ] **Step 1: Write the failing tests**

```ts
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
```

- [ ] **Step 2: Run to verify they fail**

Run: `npx vitest run src/pages/Home/components/motion/hardShadow.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `shadowFor`, `tiltFromPointer` in `hardShadow.ts` and export `pressable` from `pressable.ts`; make `HeroSection.tsx` import `pressable` instead of its local const.**

- [ ] **Step 4: Run to verify they pass**

Run: `npx vitest run src/pages/Home/components/motion/hardShadow.test.ts`
Expected: 8 passed.

- [ ] **Step 5: Commit** — `feat(home): shared hard-shadow and tilt math`

---

### Task 2: StampHeading and section headings

**Files:**
- Create: `src/pages/Home/components/motion/StampHeading.tsx`
- Test: `src/pages/Home/components/motion/StampHeading.test.tsx`
- Modify: `CapabilitiesSection.tsx`, `WorkflowSection.tsx`, `ManifestoSection.tsx`, `Team.tsx`, `TechStack.tsx`, `EntryPointsSection.tsx`, `ContactSection.tsx` (all in `src/pages/Home/components/homeSections/`) — replace each section `h2` / `motion.h2`.

**Interfaces:**
- Produces: `StampHeading(props: { className?: string; barColor?: string; children: ReactNode }): JSX.Element` — renders one `motion.h2` with the given `className` and children, followed inside it by an `aria-hidden` bar `<span>` (block, `mt-[0.18em] h-[0.12em] min-h-1 w-[2.4em]`, `origin-left`, background `barColor`, default `#ff2bf9`).
- Motion (once, in view, `margin: "-80px"`): heading `opacity 0 → 1`, `scale 1.06 → 1`, `rotate -1.2 → 0`, duration `0.16`, ease `[0.7, 0, 0.84, 0]` (accelerating, reads as impact); bar `scaleX 0 → 1`, delay `0.22`, duration `0.18`. Reduced motion (`useReducedMotion()`): `initial={false}`, bar at full width.
- Bar colors per section: Capabilities `#ff2bf9`, Workflow `#d7ff4f`, Manifesto `#111111`, Team `#ff2bf9`, TechStack `#ff2bf9`, EntryPoints `#ff2bf9`, Contact `#ff2bf9`.

- [ ] **Step 1: Write the failing tests**

```tsx
it("renders a level-2 heading with its text as the accessible name", () => {
  render(<StampHeading>Manifiesto</StampHeading>);
  expect(screen.getByRole("heading", { level: 2, name: "Manifiesto" })).toBeInTheDocument();
});
it("hides the decorative bar from assistive tech", () => {
  const { container } = render(<StampHeading barColor="#111111">Manifiesto</StampHeading>);
  expect(container.querySelector('h2 > span[aria-hidden="true"]')).toHaveStyle({ backgroundColor: "#111111" });
});
it("starts fully visible when the user prefers reduced motion", () => {
  vi.spyOn(framer, "useReducedMotion").mockReturnValue(true);
  render(<StampHeading>Manifiesto</StampHeading>);
  expect(screen.getByRole("heading", { level: 2 })).not.toHaveStyle({ opacity: "0" });
});
```

(`import * as framer from "framer-motion"`; restore mocks in `afterEach`.)

- [ ] **Step 2: Run to verify they fail** — `npx vitest run src/pages/Home/components/motion/StampHeading.test.tsx` → FAIL (module not found).
- [ ] **Step 3: Implement `StampHeading`, then swap it into the seven sections, keeping each heading's existing classes and inner spans.**
- [ ] **Step 4: Run to verify they pass** — same command → 3 passed; `npx tsc -p tsconfig.app.json --noEmit` → no errors.
- [ ] **Step 5: Commit** — `feat(home): stamped section headings`

---

### Task 3: BrutalCard and the card grids

**Files:**
- Create: `src/pages/Home/components/motion/BrutalCard.tsx`
- Test: `src/pages/Home/components/motion/BrutalCard.test.tsx`
- Modify: `CapabilitiesSection.tsx` (tilt), `EntryPointsSection.tsx` (as link, tilt), `ManifestoSection.tsx`, `Team.tsx`, `WorkflowSection.tsx`

**Interfaces:**
- Consumes: `HardShadow`, `shadowFor`, `tiltFromPointer` from Task 1.
- Produces: `BrutalCard(props: { as?: "article" | "a"; href?: string; id?: string; shadow: HardShadow; hoverLift?: boolean; tilt?: boolean; index?: number; className?: string; children: ReactNode }): JSX.Element`
  - `as` default `"article"`; `hoverLift` default `true` (on hover: `y -4px`, shadow lift `+4`); `tilt` default `false`; `index` default `0`.
  - Shadow is a motion value fed by `shadowFor`; the card's own Tailwind `shadow-[…]`, `hover:shadow-[…]`, `hover:-translate-y-1` and `transition` classes are removed from the call sites.
  - Entrance (once, in view, `amount: 0.25`): from `y -48`, `rotate ±2.5` (sign alternates by `index`), `opacity 0`, `reveal 0` → `y 0`, `rotate 0`, `opacity 1`; spring `stiffness 260, damping 20`, delay `index * 0.09`; `reveal 0 → 1` starts `0.3s` after the drop, lasts `0.12s`.
  - Tilt: on `pointermove` with `pointerType === "mouse"` only, spring `rotateX/rotateY` toward `tiltFromPointer(...)` with `transformPerspective: 900`; reset to 0 on `pointerleave`.
  - Reduced motion: no entrance, no tilt, `reveal` 1 from the start; hover lift stays.
- Call-site shadows: Capabilities `{ x: 8, y: 8, color: "#111111" }`; EntryPoints, Manifesto, Team `{ x: 10, y: 10, color: "#111111" }`; Workflow `{ x: 10, y: 10, color: "#ffffff" }` with `hoverLift={false}` (it has no hover today).

- [ ] **Step 1: Write the failing tests**

```tsx
const shadow = { x: 10, y: 10, color: "#111111" };
it("renders a link card with its href and id", () => {
  render(<BrutalCard as="a" href="/servicios/web" id="servicios-web" shadow={shadow}>Web</BrutalCard>);
  const link = screen.getByRole("link", { name: "Web" });
  expect(link).toHaveAttribute("href", "/servicios/web");
  expect(link).toHaveAttribute("id", "servicios-web");
});
it("renders as an article by default", () => {
  render(<BrutalCard shadow={shadow}>Card</BrutalCard>);
  expect(screen.getByRole("article")).toHaveTextContent("Card");
});
it("is fully visible with its resting shadow under reduced motion", () => {
  vi.spyOn(framer, "useReducedMotion").mockReturnValue(true);
  render(<BrutalCard shadow={shadow}>Card</BrutalCard>);
  const card = screen.getByRole("article");
  expect(card).not.toHaveStyle({ opacity: "0" });
  expect(card.style.boxShadow).toBe("10px 10px 0px #111111");
});
it("does not tilt for touch pointers", () => {
  render(<BrutalCard tilt shadow={shadow}>Card</BrutalCard>);
  const card = screen.getByRole("article");
  fireEvent.pointerMove(card, { pointerType: "touch", clientX: 500, clientY: 0 });
  expect(card.style.transform).not.toMatch(/rotateY\((?!0)/);
});
```

- [ ] **Step 2: Run to verify they fail** — `npx vitest run src/pages/Home/components/motion/BrutalCard.test.tsx` → FAIL (module not found).
- [ ] **Step 3: Implement `BrutalCard` (`motion.article` / `motion.a`), then convert the five grids; drop the old `motion.article` entrance props in Manifesto and Team.**
- [ ] **Step 4: Run to verify they pass** — same command → 4 passed; `npx tsc -p tsconfig.app.json --noEmit` → no errors.
- [ ] **Step 5: Commit** — `feat(home): cards dealt into place with hard shadows and tilt`

---

### Task 4: Pressable CTAs and hero hardening

**Files:**
- Modify: `src/pages/Home/components/homeSections/ContactSection.tsx`, `src/pages/Home/components/homeSections/Team.tsx` (CTA links), `src/pages/Home/components/hero/HeroHeadline.tsx`
- Test: `src/pages/Home/Home.test.tsx`

**Interfaces:**
- Consumes: `pressable` from Task 1.
- Contact and Team CTAs: replace `transition hover:-translate-y-1 …hover:shadow-[…]` with `pressable`, keeping their own colors (`bg-[#d7ff4f] text-black border-black`) and resting shadow `shadow-[6px_6px_0_#111111]`; font stays `font-semibold` (override the mono/tracking from `pressable` with `font-sans normal-case tracking-normal text-base`).
- `HeroHeadline`: blocks are draggable only when `matchMedia("(pointer: fine)").matches` and motion is not reduced.

- [ ] **Step 1: Write the failing tests** (`Home.test.tsx`; mock `TransitionAnimate` to a passthrough and `./components/hero/CardStack` to `() => null`, as `src/App.test.tsx` does for its modules)

```tsx
it("renders the hero headline with its full text", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole("heading", { level: 1, name: "Software a medida. Diseño con identidad." })).toBeInTheDocument();
});
it("renders every section heading", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(7);
});
it("shows the static pile and not the 3D canvas on narrow screens", () => {
  const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
  expect(container.querySelector("canvas")).toBeNull();
  expect(container.querySelectorAll('section img[alt=""]').length).toBeGreaterThanOrEqual(3);
});
it("does not make headline blocks draggable without a fine pointer", () => {
  const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
  expect(container.querySelector("h1 [draggable], h1 .cursor-grab")).toBeNull();
});
```

(The setup's `matchMedia` mock returns `matches: false`, so the page is narrow and coarse-pointer in these tests.)

- [ ] **Step 2: Run to verify** — `npx vitest run src/pages/Home/Home.test.tsx` → the drag test FAILS (blocks carry `cursor-grab` today); the others may pass already.
- [ ] **Step 3: Gate drag and the `cursor-grab` class on the fine-pointer media query in `HeroHeadline`; apply `pressable` to the Contact and Team CTAs.**
- [ ] **Step 4: Run to verify they pass** — same command → 4 passed.
- [ ] **Step 5: Commit** — `feat(home): pressable CTAs; hero drag only with a mouse`

---

### Task 5: Whole-page verification

**Files:** none (verification only; fix and amend the owning task's files if something fails).

- [ ] **Step 1: Full test run** — `npx vitest run` → all new tests pass; the only failures are the 3 that already fail on `main` (`App.test.tsx` software route, two in `Navbar.test.tsx`).
- [ ] **Step 2: Typecheck and build** — `npx tsc -p tsconfig.app.json --noEmit && npm run build` → no type errors, `✓ built`.
- [ ] **Step 3: Visual check** with `npx vite preview --port 4317` and Playwright (bundled Chromium at `~/Library/Caches/ms-playwright/chromium-1243`): desktop 1440×900 scrolled through every section after entrances settle; mobile 390×844; desktop with `reducedMotion: "reduce"`; and a direct load of `/#servicios-web`. Expected: every heading and card visible, bars under headings, shadows at rest, no content stuck invisible, no console errors other than the pre-existing `_vercel/insights` 404.
- [ ] **Step 4: Commit** any fixes — `fix(home): …`
