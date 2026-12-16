// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import PanelLayout from "@components/layout/PanelLayout";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom lacks ResizeObserver, needed by the resizable groups created by a split
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  // jsdom has no layout: give Floating UI a viewport to keep the menu inside
  Object.defineProperty(document.documentElement, "clientWidth", {
    configurable: true,
    value: window.innerWidth,
  });
  Object.defineProperty(document.documentElement, "clientHeight", {
    configurable: true,
    value: window.innerHeight,
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<PanelLayout />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const panels = () => container.querySelectorAll<HTMLElement>("[data-panel-id]");
const firstPanel = () => panels()[0]!;
const panelContent = () => firstPanel().firstElementChild as HTMLElement;
const menu = () => document.querySelector<HTMLElement>('[role="menu"]');

async function dispatchMouse(
  target: HTMLElement,
  type: "click" | "contextmenu",
  x = 0,
  y = 0,
) {
  await act(async () => {
    target.dispatchEvent(
      new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
      }),
    );
  });
}

describe("PanelContainer menu", () => {
  it("opens at the point of a right click on the panel content", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);

    expect(menu()?.style.left).toBe("120px");
    expect(menu()?.style.top).toBe("80px");
  });

  it("is rendered outside the panel, on the overlay layer", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);

    expect(menu()).not.toBeNull();
    expect(firstPanel().contains(menu())).toBe(false);
  });

  it("moves to the point of a new right click", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);
    await dispatchMouse(panelContent(), "contextmenu", 200, 150);

    expect(menu()?.style.left).toBe("200px");
    expect(menu()?.style.top).toBe("150px");
  });

  it("does not open with a left click", async () => {
    await dispatchMouse(panelContent(), "click", 120, 80);

    expect(menu()).toBeNull();
  });

  it("closes with Escape", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });

    expect(menu()).toBeNull();
  });

  it("closes when pressing outside of it", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);
    await act(async () => {
      document.body.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true }),
      );
    });

    expect(menu()).toBeNull();
  });

  it("runs the chosen action and closes", async () => {
    await dispatchMouse(panelContent(), "contextmenu", 120, 80);
    const split = menu()!.querySelector<HTMLElement>('[role="menuitem"]')!;
    await dispatchMouse(split, "click");

    expect(panels()).toHaveLength(2);
    expect(menu()).toBeNull();
  });
});
