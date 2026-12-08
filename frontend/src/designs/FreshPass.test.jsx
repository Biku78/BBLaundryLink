// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../app/store";
import FreshPass from "./FreshPass";

afterEach(() => {
  cleanup();
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

describe("authentication page", () => {
  for (const initial of ["login", "register"]) {
    it(`renders ${initial} and updates the top bar on scroll`, () => {
      const { container } = render(
        <Provider store={store}>
          <FreshPass initial={initial} onBack={() => {}} onSuccess={() => {}} onModeChange={() => {}} />
        </Provider>,
      );
      const bar = container.querySelector(".fresh-pass-topbar");
      expect(bar).toBeTruthy();
      expect(bar.classList.contains("scrolled")).toBe(false);
      Object.defineProperty(window, "scrollY", { value: 20, configurable: true });
      fireEvent.scroll(window);
      expect(bar.classList.contains("scrolled")).toBe(true);
    });
  }
});
