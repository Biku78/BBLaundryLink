// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import { api } from "../services/api";
import { adminActions, can, visibleModules, landingFor, getSnapshot } from "../services/adminApi";
import AdminDesign from "../designs/AdminDesign";

// These legacy tests exercise the editor and local demo role model in isolation.
// The server-backed wrapper has separate tests in LiveHomepageBuilder.test.jsx.
vi.mock("./LiveHomepageBuilder", async () => {
  const { BuilderPanel } = await import("./AdminBuilder");
  return { default: ({ db, notify }) => <BuilderPanel db={db} notify={notify} partners={db.partners || []} /> };
});
import { DEFAULT_HOME_CONTENT, getPath } from "../data/homeContent";

function renderAs(role) {
  const store = configureStore({
    reducer: { auth: authReducer, [api.reducerPath]: api.reducer },
    middleware: (getDefault) => getDefault().concat(api.middleware),
    preloadedState: { auth: { token: "t", user: { Name: "Test Admin", Email: "t@bbll.in", Role: role } } },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <AdminDesign />
      </MemoryRouter>
    </Provider>,
  );
}

beforeEach(() => { window.localStorage.clear(); adminActions.resetDemoData(); });
afterEach(cleanup);

describe("permissions model", () => {
  it("super admin has every permission, support agent does not", () => {
    const { roles } = getSnapshot();
    expect(can(roles, "Super Admin", "payments.manage")).toBe(true);
    expect(can(roles, "Support Agent", "payments.manage")).toBe(false);
    expect(can(roles, "Support Agent", "orders.manage")).toBe(true);
    expect(visibleModules(roles, "Support Agent")).not.toContain("payments");
  });

  it("hides menu items the role cannot view", () => {
    renderAs("Support Agent");
    const nav = screen.getAllByRole("navigation")[0];
    expect(within(nav).queryByRole("button", { name: /Payments/ })).toBeNull();
    expect(within(nav).queryByRole("button", { name: /Roles/ })).toBeNull();
    expect(within(nav).getByRole("button", { name: /Orders/ })).toBeTruthy();
  });

  it("opens the role's landing panel instead of overview", async () => {
    renderAs("Finance");
    expect(await screen.findByText("Partner settlements")).toBeTruthy();
  });

  it("persists a permission toggle", () => {
    const { roles } = getSnapshot();
    adminActions.setPermission("role-support", "payments.view", true);
    expect(getSnapshot().roles.find((r) => r.id === "role-support").permissions["payments.view"]).toBe(true);
    adminActions.setPermission("role-support", "payments.view", false);
    expect(can(getSnapshot().roles, "Support Agent", "payments.view")).toBe(false);
    expect(roles.length).toBeGreaterThan(0);
  });

  it("module toggle flips every action in that module", () => {
    adminActions.setModulePermissions("role-cms", "offers", false);
    const role = getSnapshot().roles.find((r) => r.id === "role-cms");
    expect(role.permissions["offers.view"]).toBe(false);
    expect(role.permissions["offers.manage"]).toBe(false);
  });

  it("applies presets and respects the landing panel", () => {
    adminActions.applyPreset("role-ops", ["overview.view", "orders.view"]);
    const roles = getSnapshot().roles;
    expect(Object.values(roles.find((r) => r.id === "role-ops").permissions).filter(Boolean)).toHaveLength(2);
    expect(landingFor(roles, "Finance")).toBe("payments");
  });

  it("blocks deleting a system role but allows custom ones", () => {
    adminActions.deleteRole("role-super");
    expect(getSnapshot().roles.some((r) => r.id === "role-super")).toBe(true);
    adminActions.deleteRole("role-cms");
    expect(getSnapshot().roles.some((r) => r.id === "role-cms")).toBe(false);
  });
});

describe("staff management", () => {
  it("invites an admin and assigns a role", () => {
    adminActions.inviteStaff({ name: "New Person", email: "new@bbll.in", role: "Finance" });
    const staff = getSnapshot().staff;
    expect(staff[0].email).toBe("new@bbll.in");
    expect(staff[0].role).toBe("Finance");
    expect(staff[0].status).toBe("invited");
  });

  it("changes a member's role through updateStaff", () => {
    adminActions.updateStaff("u-4", { role: "Finance" });
    expect(getSnapshot().staff.find((u) => u.id === "u-4").role).toBe("Finance");
  });
});

describe("home page CMS", () => {
  it("saves edited content and reads it back", () => {
    const home = { ...getSnapshot().home };
    adminActions.updateHomeContent("hero.line3", "Edited In Test!");
    expect(getPath(getSnapshot().home, "hero.line3")).toBe("Edited In Test!");
    adminActions.saveHomeContent(getSnapshot().home);
    expect(JSON.parse(window.localStorage.getItem("bbll:admin:v1")).home.hero.line3).toBe("Edited In Test!");
    expect(home).toBeTruthy();
  });

  it("supports list editing (offer cards) and section toggles", () => {
    const items = [{ code: "TEST5", title: "Test offer", text: "Only a test", tone: "blue" }];
    adminActions.updateHomeContent("offers.items", items);
    expect(getSnapshot().home.offers.items).toHaveLength(1);
    adminActions.toggleHomeSection("offers");
    expect(getSnapshot().home.sections.find((s) => s.id === "offers").enabled).toBe(false);
  });

  it("resets content back to the shipped defaults", () => {
    adminActions.updateHomeContent("hero.line2", "Broken");
    adminActions.resetHomeContent();
    expect(getSnapshot().home.hero.line2).toBe(DEFAULT_HOME_CONTENT.hero.line2);
  });

  it("renders the page builder for a CMS editor", async () => {
    renderAs("CMS Editor");
    expect(await screen.findByText("Home page builder")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /^Publish$/ }).length).toBeGreaterThan(0);
  });
});
