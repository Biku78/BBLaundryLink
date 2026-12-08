// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "./HomePage";

const state = vi.hoisted(() => ({ fail: false }));
vi.mock("../services/api", () => ({
  useGetHomepageQuery: () => state.fail ? { isError: true, refetch: vi.fn() } : { data: { design: { blocks: [{ id: "hello", type: "text", enabled: true, title: "Server heading", body: "Managed content" }], theme: {}, nav: {}, footer: { text: "Server footer" }, seo: { title: "Managed title" } } } },
  useGetPartnersQuery: () => ({ data: [] }),
}));
afterEach(() => { cleanup(); state.fail = false; });
describe("public home page", () => {
  it("renders published server content", async () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(screen.getByText("Server heading")).toBeTruthy();
    expect(screen.getByText("Server footer")).toBeTruthy();
    await waitFor(() => expect(document.title).toBe("Managed title"));
  });
  it("shows a failure rather than silently displaying sample content", () => {
    state.fail = true;
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(screen.getByRole("alert").textContent).toContain("Unable to load");
  });
});
