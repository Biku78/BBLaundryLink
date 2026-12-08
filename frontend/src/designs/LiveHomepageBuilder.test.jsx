// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { DEFAULT_DESIGN } from "../data/pageDesign";
import LiveHomepageBuilder from "./LiveHomepageBuilder";

const calls = vi.hoisted(() => ({ publish: null, error: false }));
vi.mock("../services/api", () => ({
  useGetHomepageQuery: () => calls.error ? { isError: true, refetch: vi.fn() } : { data: { design: DEFAULT_DESIGN, version: 7 } },
  useGetPartnersQuery: () => ({ data: [] }),
  usePublishHomepageMutation: () => [(args) => { calls.publish = args; return { unwrap: () => Promise.resolve(args) }; }, { isLoading: false }],
}));
afterEach(() => { cleanup(); calls.publish = null; calls.error = false; });

describe("live home page builder", () => {
  it("sends a changed draft with its loaded version", async () => {
    const notify = vi.fn();
    render(<LiveHomepageBuilder db={{}} notify={notify} />);
    fireEvent.click(screen.getAllByRole("button", { name: /Toggle visibility/i })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /^Publish$/ })[0]);
    await waitFor(() => expect(notify).toHaveBeenCalledWith("Published — the live home page updated"));
    expect(calls.publish.version).toBe(7);
    expect(calls.publish.design.blocks[0].enabled).toBe(false);
  });
  it("does not silently fall back to demo data when the API fails", () => {
    calls.error = true;
    render(<LiveHomepageBuilder db={{}} notify={() => {}} />);
    expect(screen.getByRole("alert").textContent).toContain("Unable to load");
    expect(screen.queryByText("Home page builder")).toBeNull();
  });
});
