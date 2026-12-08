// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import { api } from "../services/api";
import { adminActions, getSnapshot } from "../services/adminApi";
import AdminDesign from "../designs/AdminDesign";
import {
  BLOCK_TYPES, BLOCK_GROUPS, newBlock, themeVars, DEFAULT_DESIGN, THEME_PRESETS,
} from "../data/pageDesign";

function renderAs(role = "Super Admin") {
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

async function openBuilder() {
  renderAs();
  fireEvent.click(screen.getAllByRole("button", { name: /Page builder/i })[0]);
  return screen.findByText("Home page builder");
}

beforeEach(() => { window.localStorage.clear(); adminActions.resetDemoData(); });
afterEach(cleanup);

describe("block library", () => {
  it("ships many block types grouped for the add menu", () => {
    expect(Object.keys(BLOCK_TYPES).length).toBeGreaterThanOrEqual(15);
    const grouped = BLOCK_GROUPS.flatMap((g) => g.types);
    expect(grouped.length).toBe(Object.keys(BLOCK_TYPES).length);
    expect(Object.keys(BLOCK_TYPES).sort()).toEqual([...grouped].sort());
  });

  it("creates a ready-to-edit block with defaults and a unique id", () => {
    const a = newBlock("cta");
    const b = newBlock("cta");
    expect(a.id).not.toBe(b.id);
    expect(a.title).toBeTruthy();
    expect(a.enabled).toBe(true);
  });

  it("defaults to a full home page layout", () => {
    expect(DEFAULT_DESIGN.blocks.length).toBeGreaterThanOrEqual(6);
    expect(DEFAULT_DESIGN.blocks.map((b) => b.type)).toContain("heroBento");
    expect(DEFAULT_DESIGN.theme.primary).toBe("#2563EB");
  });
});

describe("theme engine", () => {
  it("converts theme choices into CSS variables", () => {
    const vars = themeVars({ primary: "#FF0000", accent: "#00FF00", canvas: "#EEEEEE", radius: 12, density: "compact", fontDisplay: "Outfit", fontBody: "system-ui" });
    expect(vars["--bb-primary"]).toBe("#FF0000");
    expect(vars["--bb-radius"]).toBe("12px");
    expect(vars["--bb-primary-soft"]).toContain("rgba(255,0,0");
    expect(vars["--bb-font-body"]).toBe("system-ui");
  });

  it("density changes spacing variables", () => {
    const compact = themeVars({ ...THEME_PRESETS["bb-blue"].theme, density: "compact" });
    const airy = themeVars({ ...THEME_PRESETS["bb-blue"].theme, density: "airy" });
    expect(parseInt(airy["--bb-gap"], 10)).toBeGreaterThan(parseInt(compact["--bb-gap"], 10));
  });
});

describe("builder panel", () => {
  it("opens from the navbar and lists the page sections", async () => {
    await openBuilder();
    expect(screen.getAllByText(/Page sections/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Hero bento").length).toBeGreaterThan(0);
  });

  it("navigates between sections without embedding a page preview", async () => {
    await openBuilder();
    expect(screen.queryByRole("region", { name: "Page preview" })).toBeNull();
    const picker = screen.getByLabelText("Choose section");
    const first = picker.value;
    fireEvent.click(screen.getByRole("button", { name: "Next section" }));
    expect(picker.value).not.toBe(first);
    fireEvent.change(picker, { target: { value: first } });
    expect(picker.value).toBe(first);
  });

  it("keeps section controls focused and restores selection after discarding a new section", async () => {
    await openBuilder();
    expect(screen.getAllByRole("button", { name: "Toggle visibility" })).toHaveLength(1);
    expect(screen.queryByRole("region", { name: "Sections library" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Explore section library" }));
    const library = screen.getByRole("region", { name: "Sections library" });
    fireEvent.change(within(library).getByLabelText("Search sections"), { target: { value: "newsletter" } });
    fireEvent.click(within(library).getByRole("button", { name: /Newsletter signup/i }));
    expect(screen.queryByRole("region", { name: "Sections library" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(screen.getByLabelText("Choose section").value).toBe(getSnapshot().design.blocks[0].id);
  });

  it("shows hidden status without publishing the change", async () => {
    await openBuilder();
    fireEvent.click(screen.getByRole("button", { name: "Toggle visibility" }));
    expect(screen.getByRole("complementary", { name: "Section settings" }).textContent).toContain("Hidden from page");
    expect(getSnapshot().design.blocks[0].enabled).toBe(true);
  });

  it("searches settings and restores a saved section", async () => {
    await openBuilder();
    const inspector = screen.getByRole("complementary", { name: "Section settings" });
    const name = within(inspector).getByLabelText("Section name");
    const original = name.value;
    fireEvent.change(name, { target: { value: "A new name" } });
    fireEvent.click(within(inspector).getByRole("button", { name: "Restore section" }));
    expect(within(inspector).getByLabelText("Section name").value).toBe(original);
    fireEvent.change(within(inspector).getByLabelText("Search section settings"), { target: { value: "no such setting" } });
    expect(within(inspector).getByText(/No settings found/)).toBeTruthy();
    expect(within(inspector).queryByLabelText("Section name")).toBeNull();
  });

  it("filters the library and adds a section to the draft", async () => {
    await openBuilder();
    fireEvent.click(screen.getByRole("button", { name: "Explore section library" }));
    const library = screen.getByRole("region", { name: "Sections library" });
    fireEvent.change(within(library).getByLabelText("Search sections"), { target: { value: "newsletter" } });
    expect(within(library).queryByText("Hero bento (full)")).toBeNull();
    fireEvent.click(within(library).getByRole("button", { name: /Newsletter signup/i }));
    expect(screen.getByText(/Newsletter signup added/i)).toBeTruthy();
    expect(screen.getByRole("complementary", { name: "Section settings" }).textContent).toContain("Newsletter signup");
  });

  it("edits a selected section from the inspector", async () => {
    await openBuilder();
    const inspector = screen.getByRole("complementary", { name: "Section settings" });
    fireEvent.change(within(inspector).getByLabelText("Section name"), { target: { value: "My custom hero" } });
    expect(within(inspector).getByLabelText("Section name").value).toBe("My custom hero");
    expect(screen.getByText(/Unpublished changes/i)).toBeTruthy();
  });

  it("adds a block from the sheet", async () => {
    await openBuilder();
    const before = getSnapshot().design.blocks.length;
    fireEvent.click(screen.getAllByRole("button", { name: /^Add$/ })[0]);
    fireEvent.click(within(await screen.findByRole("dialog", { name: "Add a section" })).getByText("Newsletter signup"));
    const blocks = getSnapshot().design.blocks;
    expect(blocks.length).toBe(before);
    expect(screen.getByText(/Newsletter signup added/i)).toBeTruthy();
  });

  it("toggles, reorders and deletes blocks in the draft", async () => {
    await openBuilder();
    const toggles = screen.getAllByRole("button", { name: /Toggle visibility/i });
    fireEvent.click(toggles[0]);
    const ups = screen.getAllByRole("button", { name: /Move down/i });
    fireEvent.click(ups[0]);
    const deletes = screen.getAllByRole("button", { name: /^Delete$/i });
    fireEvent.click(deletes[deletes.length - 1]);
    expect(screen.getByText(/Unpublished changes/i)).toBeTruthy();
  });

  it("publishes the draft so the store and the customer page both update", async () => {
    await openBuilder();
    fireEvent.click(screen.getAllByRole("button", { name: /Toggle visibility/i })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /^Publish$/ })[0]);
    const saved = JSON.parse(window.localStorage.getItem("bbll:admin:v1"));
    expect(saved.design.blocks[0].enabled).toBe(false);
    expect(saved.design.publishedAt).toBeTruthy();
  });

  it("applies a palette preset to the whole design", async () => {
    await openBuilder();
    fireEvent.click(screen.getAllByRole("button", { name: /Design/i })[0]);
    fireEvent.click(await screen.findByText("Sunset"));
    fireEvent.click(screen.getAllByRole("button", { name: /^Publish$/ })[0]);
    expect(getSnapshot().design.theme.primary).toBe("#EA580C");
  });

  it("can undo and redo changes to SEO settings", async () => {
    await openBuilder();
    fireEvent.click(screen.getByRole("button", { name: /SEO/i }));
    const title = screen.getByLabelText(/Browser tab title/i);
    const original = title.value;
    fireEvent.change(title, { target: { value: "Updated page title" } });
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(title.value).toBe(original);
    fireEvent.click(screen.getByRole("button", { name: "Redo" }));
    expect(title.value).toBe("Updated page title");
  });

  it("saves SEO metadata", async () => {
    await openBuilder();
    fireEvent.click(screen.getByRole("button", { name: /SEO/i }));
    const title = screen.getByLabelText(/Browser tab title/i);
    fireEvent.change(title, { target: { value: "My laundry site" } });
    fireEvent.click(screen.getAllByRole("button", { name: /^Publish$/ })[0]);
    expect(JSON.parse(window.localStorage.getItem("bbll:admin:v1")).design.seo.title).toBe("My laundry site");
  });
});
