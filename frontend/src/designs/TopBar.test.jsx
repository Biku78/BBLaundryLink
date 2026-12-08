// @vitest-environment jsdom
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import TopBar from "../designs/TopBar";
import { navFromBlocks, anchorId, BLOCK_TYPES } from "../data/pageDesign";
import { defaultBlocks } from "../data/pageDesign";

const NAV = [
  { id: "partners", label: "Partners" },
  { id: "how-it-works", label: "How it Works" },
  { id: "offers", label: "Offers" },
];

afterEach(cleanup);

describe("TopBar", () => {
  it("renders the brand logo on a solid plate so it stays readable", () => {
    render(<TopBar nav={NAV} activeId="partners" onNavigate={() => {}} />);
    const logo = screen.getByAltText("BB LaundryLink");
    expect(logo).toBeTruthy();
    expect(logo.closest("span").className).toContain("bg-white");
  });

  it("marks only the section that is in view as current", () => {
    render(<TopBar nav={NAV} activeId="offers" onNavigate={() => {}} />);
    expect(screen.getByRole("button", { name: "Offers", current: true })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Partners", current: true })).toBeNull();
  });

  it("fires navigation for the clicked section", () => {
    let target = null;
    render(<TopBar nav={NAV} activeId="partners" onNavigate={(id) => { target = id; }} />);
    fireEvent.click(screen.getByRole("button", { name: "How it Works" }));
    expect(target).toBe("how-it-works");
  });

  it("exposes an accessible menu for mobile", () => {
    render(<TopBar nav={NAV} activeId="partners" onNavigate={() => {}} />);
    const menu = screen.getByLabelText("Menu");
    fireEvent.click(menu);
    expect(screen.getAllByText("Offers").length).toBeGreaterThan(1);
  });

  it("shows the announcement bar only when enabled", () => {
    const { rerender } = render(<TopBar nav={NAV} activeId="partners" onNavigate={() => {}} announcement={{ enabled: false, text: "Hidden" }} />);
    expect(screen.queryByText("Hidden")).toBeNull();
    rerender(<TopBar nav={NAV} activeId="partners" onNavigate={() => {}} announcement={{ enabled: true, text: "Big sale", tone: "orange" }} />);
    expect(screen.getByText("Big sale")).toBeTruthy();
  });
});

describe("section anchors", () => {
  it("every default block can be scrolled to by a stable id", () => {
    defaultBlocks().forEach((block) => {
      const id = anchorId(block);
      expect(typeof id).toBe("string");
      expect(id.length).toBeGreaterThan(0);
    });
  });

  it("legacy nav targets map onto the right blocks", () => {
    expect(anchorId({ type: "partners", id: "x" })).toBe("partners");
    expect(anchorId({ type: "howItWorks", id: "y" })).toBe("how-it-works");
    expect(anchorId({ type: "offers", id: "z" })).toBe("offers");
    // unknown types get a unique per-block anchor
    expect(anchorId({ type: "text", id: "abc" })).toBe("block-abc");
  });

  it("builds nav items from published blocks only", () => {
    const blocks = [
      { id: "h", type: "heroBento", enabled: true, label: "Hero" },
      { id: "p", type: "partners", enabled: true, label: "Partner spotlight" },
      { id: "o", type: "offers", enabled: true, label: "Offer cards" },
      { id: "x", type: "faq", enabled: false, label: "Hidden FAQ" },
    ];
    const nav = navFromBlocks(blocks);
    expect(nav.map((n) => n.id)).toEqual(["partners", "offers"]);
    expect(nav.map((n) => n.label)).toEqual(["Partner spotlight", "Offer cards"]);
  });

  it("honours a nav override from the builder", () => {
    const blocks = [
      { id: "p", type: "partners", enabled: true, label: "Partners" },
      { id: "o", type: "offers", enabled: true, label: "Offers" },
    ];
    const nav = navFromBlocks(blocks, { items: [{ label: "Home", to: "home" }, { label: "Deals", to: "offers" }, { label: "Gone", to: "how-it-works" }] });
    expect(nav.map((n) => n.label)).toEqual(["Home", "Deals"]);
  });

  it("has a block definition for every nav-able legacy section", () => {
    ["partners", "howItWorks", "offers"].forEach((type) => expect(BLOCK_TYPES[type]).toBeTruthy());
  });
});

describe("admin settings", () => {
  beforeEach(() => window.localStorage.clear());

  it("groups settings into business, access, operations, comms and data", async () => {
    const { SettingsPanel } = await import("../designs/AdminSettings");
    render(
      <SettingsPanel
        db={{
          settings: { platformName: "BB", city: "BBSR", commission: 12, pickupFee: 0, freePickupAbove: 199, cancelWindow: 15, supportPhone: "", supportEmail: "", sendOrderSms: true, sendOfferPush: true, autoApprovePartners: false },
          roles: [{ id: "r1", name: "Super Admin", tone: "violet", system: true, permissions: {} }],
          staff: [{ id: "u1", name: "A", role: "Super Admin" }],
          orders: [],
        }}
        notify={() => {}}
        currentRole="Super Admin"
        go={() => {}}
      />,
    );
    expect(screen.getByText("Control centre")).toBeTruthy();
    ["Platform identity", "Permission defaults", "Order rules", "Channels", "Data tools"].forEach((label) => {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    });
  });
});
