// Local admin "database". Every mutation is persisted to localStorage so the
// admin console survives a page refresh.
//
// When the Go backend exposes admin endpoints, only the `persist`/`load` pair
// (and the exported action bodies) need to change to `fetch` calls — the UI in
// designs/AdminDesign.jsx does not read storage directly.

import {
  PARTNERS, ORDERS, CUSTOMERS, COUPONS, SETTLEMENTS, REVIEWS, SERVICES,
  ACTIVITY, SETTINGS, ORDER_PIPELINE,
} from "../data/adminData";
import { DEFAULT_ROLES, DEFAULT_STAFF, PERMISSION_KEYS } from "../data/adminRbac";
import { DEFAULT_DESIGN, deepMerge as mergeDesign } from "../data/pageDesign";
import { DEFAULT_HOME_CONTENT, deepMerge, setPath } from "../data/homeContent";

const STORAGE_KEY = "bbll:admin:v1";

const SEED = () => ({
  roles: DEFAULT_ROLES,
  staff: DEFAULT_STAFF,
  home: DEFAULT_HOME_CONTENT,
  design: DEFAULT_DESIGN,
  homeDraft: null,
  partners: PARTNERS,
  orders: ORDERS,
  customers: CUSTOMERS,
  coupons: COUPONS,
  settlements: SETTLEMENTS,
  reviews: REVIEWS,
  services: SERVICES,
  activity: ACTIVITY,
  settings: SETTINGS,
  seq: 2900,
});

const listeners = new Set();
let db = load();

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED();
    const parsed = JSON.parse(raw);
    // Guard against an older/partial shape: fall back per-key.
    const seed = SEED();
    return {
      ...seed,
      ...parsed,
      settings: { ...seed.settings, ...(parsed.settings || {}) },
      roles: parsed.roles?.length ? parsed.roles : seed.roles,
      staff: parsed.staff?.length ? parsed.staff : seed.staff,
      home: parsed.home ? deepMerge(seed.home, parsed.home) : seed.home,
      design: parsed.design ? mergeDesign(seed.design, parsed.design) : seed.design,
    };
  } catch {
    return SEED();
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    /* storage may be full or disabled — state still lives in memory */
  }
  listeners.forEach((fn) => fn(db));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getSnapshot() {
  return db;
}

function commit(next, activity) {
  db = {
    ...next,
    activity: activity
      ? [{ id: `a-${Date.now()}`, when: "just now", ...activity }, ...next.activity].slice(0, 40)
      : next.activity,
  };
  persist();
  return db;
}

function stamp() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

// ---------------------------------------------------------------- partners --
export const adminActions = {
  approvePartner(id) {
    const partner = db.partners.find((p) => p.id === id);
    if (!partner) return;
    commit(
      {
        ...db,
        partners: db.partners.map((p) =>
          p.id === id ? { ...p, status: "active", docs: "verified", payout: "Weekly · every Monday" } : p,
        ),
      },
      { who: "You", what: `approved ${partner.name} as a laundry partner`, tone: "emerald" },
    );
  },

  rejectPartner(id, reason = "Documents incomplete") {
    const partner = db.partners.find((p) => p.id === id);
    if (!partner) return;
    commit(
      {
        ...db,
        partners: db.partners.map((p) =>
          p.id === id ? { ...p, status: "suspended", note: reason } : p,
        ),
      },
      { who: "You", what: `rejected ${partner.name} — ${reason}`, tone: "red" },
    );
  },

  suspendPartner(id, reason = "Suspended by admin") {
    const partner = db.partners.find((p) => p.id === id);
    if (!partner) return;
    const suspended = partner.status === "suspended";
    commit(
      {
        ...db,
        partners: db.partners.map((p) =>
          p.id === id ? { ...p, status: suspended ? "active" : "suspended", note: suspended ? "" : reason } : p,
        ),
      },
      {
        who: "You",
        what: `${suspended ? "reactivated" : "suspended"} ${partner.name}`,
        tone: suspended ? "emerald" : "red",
      },
    );
  },

  updatePartner(id, patch) {
    commit({ ...db, partners: db.partners.map((p) => (p.id === id ? { ...p, ...patch } : p)) });
  },

  // ----------------------------------------------------------------- orders --
  advanceOrder(id) {
    const order = db.orders.find((o) => o.id === id);
    if (!order) return;
    const at = ORDER_PIPELINE.indexOf(order.status);
    if (at < 0 || at >= ORDER_PIPELINE.length - 1) return;
    const next = ORDER_PIPELINE[at + 1];
    commit(
      { ...db, orders: db.orders.map((o) => (o.id === id ? { ...o, status: next } : o)) },
      { who: "You", what: `moved order ${id} to ${next}`, tone: "blue" },
    );
  },

  cancelOrder(id) {
    const order = db.orders.find((o) => o.id === id);
    if (!order) return;
    commit(
      { ...db, orders: db.orders.map((o) => (o.id === id ? { ...o, status: "Cancelled", payment: "Refunded" } : o)) },
      { who: "You", what: `cancelled order ${id} and queued a refund`, tone: "red" },
    );
  },

  assignPartner(id, partnerName) {
    const order = db.orders.find((o) => o.id === id);
    if (!order) return;
    commit(
      { ...db, orders: db.orders.map((o) => (o.id === id ? { ...o, partner: partnerName } : o)) },
      { who: "You", what: `reassigned order ${id} to ${partnerName}`, tone: "orange" },
    );
  },

  newOrder({ customer, partner, service, qty, amount }) {
    const seq = db.seq + 1;
    const id = `BB-${seq}`;
    const order = {
      id, customer, partner, service, qty,
      amount: Number(amount) || 0,
      status: "Placed",
      payment: "Cash",
      placed: `Today, ${stamp()}`,
      slot: "Pickup next slot",
      area: "Bhubaneswar",
    };
    commit({ ...db, seq, orders: [order, ...db.orders] }, { who: "You", what: `created booking ${id} for ${customer}`, tone: "blue" });
    return id;
  },

  // -------------------------------------------------------------- customers --
  toggleCustomerBlock(id) {
    const customer = db.customers.find((c) => c.id === id);
    if (!customer) return;
    const blocked = customer.status === "blocked";
    commit(
      {
        ...db,
        customers: db.customers.map((c) => (c.id === id ? { ...c, status: blocked ? "active" : "blocked" } : c)),
      },
      { who: "You", what: `${blocked ? "unblocked" : "blocked"} customer ${customer.name}`, tone: blocked ? "emerald" : "red" },
    );
  },

  creditWallet(id, amount) {
    const customer = db.customers.find((c) => c.id === id);
    if (!customer || !amount) return;
    commit(
      { ...db, customers: db.customers.map((c) => (c.id === id ? { ...c, wallet: c.wallet + Number(amount) } : c)) },
      { who: "You", what: `credited ₹${amount} to ${customer.name}'s wallet`, tone: "violet" },
    );
  },

  // ---------------------------------------------------------------- services --
  toggleService(id) {
    const service = db.services.find((s) => s.id === id);
    if (!service) return;
    commit(
      { ...db, services: db.services.map((s) => (s.id === id ? { ...s, active: !s.active } : s)) },
      { who: "You", what: `${service.active ? "paused" : "activated"} ${service.name}`, tone: service.active ? "amber" : "emerald" },
    );
  },

  updatePrice(id, price) {
    const service = db.services.find((s) => s.id === id);
    if (!service) return;
    const value = Math.max(0, Number(price) || 0);
    commit(
      { ...db, services: db.services.map((s) => (s.id === id ? { ...s, price: value } : s)) },
      { who: "You", what: `set ${service.name} price to ₹${value} ${service.unit}`, tone: "orange" },
    );
  },

  // ----------------------------------------------------------------- coupons --
  toggleCoupon(id) {
    const coupon = db.coupons.find((c) => c.id === id);
    if (!coupon) return;
    commit(
      { ...db, coupons: db.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)) },
      { who: "You", what: `${coupon.active ? "paused" : "enabled"} coupon ${coupon.code}`, tone: coupon.active ? "amber" : "emerald" },
    );
  },

  saveCoupon(input) {
    const coupon = {
      id: `cp-${Date.now()}`,
      code: String(input.code || "").toUpperCase().replace(/\s+/g, ""),
      title: input.title || "Untitled offer",
      type: input.type || "flat",
      value: Number(input.value) || 0,
      maxDiscount: Number(input.maxDiscount) || 0,
      minOrder: Number(input.minOrder) || 0,
      uses: 0,
      limit: Number(input.limit) || 100,
      active: true,
      expires: input.expires || "2027-12-31",
    };
    commit({ ...db, coupons: [coupon, ...db.coupons] }, { who: "You", what: `created coupon ${coupon.code}`, tone: "orange" });
  },

  deleteCoupon(id) {
    const coupon = db.coupons.find((c) => c.id === id);
    commit({ ...db, coupons: db.coupons.filter((c) => c.id !== id) }, { who: "You", what: `deleted coupon ${coupon?.code || id}`, tone: "red" });
  },

  // ------------------------------------------------------------- settlements --
  paySettlement(id) {
    const settlement = db.settlements.find((s) => s.id === id);
    if (!settlement) return;
    commit(
      {
        ...db,
        settlements: db.settlements.map((s) =>
          s.id === id ? { ...s, status: "paid", date: `Released ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}` } : s,
        ),
      },
      { who: "You", what: `released ₹${settlement.payout.toLocaleString("en-IN")} to ${settlement.partner}`, tone: "emerald" },
    );
  },

  holdSettlement(id) {
    const settlement = db.settlements.find((s) => s.id === id);
    if (!settlement) return;
    commit(
      {
        ...db,
        settlements: db.settlements.map((s) => (s.id === id ? { ...s, status: s.status === "on-hold" ? "pending" : "on-hold", date: s.status === "on-hold" ? "Released for review" : "Held by admin" } : s)),
      },
      { who: "You", what: `${settlement.status === "on-hold" ? "released" : "held"} payout ${id}`, tone: "amber" },
    );
  },

  // ----------------------------------------------------------------- reviews --
  setReviewStatus(id, status) {
    const review = db.reviews.find((r) => r.id === id);
    if (!review) return;
    const labels = { published: "published", hidden: "hidden", pending: "sent to moderation", flagged: "flagged" };
    commit(
      { ...db, reviews: db.reviews.map((r) => (r.id === id ? { ...r, status } : r)) },
      { who: "You", what: `${labels[status] || status} review from ${review.customer}`, tone: status === "hidden" ? "red" : "emerald" },
    );
  },

  // ---------------------------------------------------------------- settings --
  saveSettings(patch) {
    commit({ ...db, settings: { ...db.settings, ...patch } }, { who: "You", what: "updated platform settings", tone: "blue" });
  },


  // ------------------------------------------------------- roles & permissions --
  saveRole(input) {
    const role = {
      id: input.id || `role-${Date.now()}`,
      name: String(input.name || "").trim() || "Untitled role",
      description: input.description || "",
      tone: input.tone || "blue",
      landing: input.landing || "overview",
      system: !!input.system,
      permissions: { ...input.permissions },
    };
    const exists = db.roles.some((r) => r.id === role.id);
    commit(
      { ...db, roles: exists ? db.roles.map((r) => (r.id === role.id ? role : r)) : [...db.roles, role] },
      { who: "You", what: `${exists ? "updated" : "created"} role ${role.name}`, tone: "violet" },
    );
    return role;
  },

  // Per-toggle write: used by the permission matrix so each click persists.
  setPermission(roleId, key, value) {
    const role = db.roles.find((r) => r.id === roleId);
    if (!role) return;
    commit(
      {
        ...db,
        roles: db.roles.map((r) =>
          r.id === roleId ? { ...r, permissions: { ...r.permissions, [key]: !!value } } : r,
        ),
      },
      { who: "You", what: `${value ? "granted" : "revoked"} "${key}" for ${role.name}`, tone: value ? "emerald" : "amber" },
    );
  },

  setModulePermissions(roleId, moduleId, value) {
    const role = db.roles.find((r) => r.id === roleId);
    if (!role) return;
    const keys = PERMISSION_KEYS.filter((k) => k.startsWith(`${moduleId}.`));
    const permissions = { ...role.permissions };
    keys.forEach((k) => { permissions[k] = !!value; });
    commit(
      { ...db, roles: db.roles.map((r) => (r.id === roleId ? { ...r, permissions } : r)) },
      { who: "You", what: `${value ? "enabled" : "disabled"} ${moduleId} for ${role.name}`, tone: value ? "emerald" : "amber" },
    );
  },

  applyPreset(roleId, keys) {
    const role = db.roles.find((r) => r.id === roleId);
    if (!role) return;
    const permissions = Object.fromEntries(PERMISSION_KEYS.map((k) => [k, keys.includes(k)]));
    commit(
      { ...db, roles: db.roles.map((r) => (r.id === roleId ? { ...r, permissions } : r)) },
      { who: "You", what: `applied a permission preset to ${role.name}`, tone: "blue" },
    );
  },

  deleteRole(roleId) {
    const role = db.roles.find((r) => r.id === roleId);
    if (!role || role.system) return;
    commit(
      {
        ...db,
        roles: db.roles.filter((r) => r.id !== roleId),
        staff: db.staff.map((u) => (u.role === role.name ? { ...u, role: "Support Agent" } : u)),
      },
      { who: "You", what: `deleted role ${role.name} (members moved to Support Agent)`, tone: "red" },
    );
  },

  // ------------------------------------------------------------- admin users --
  inviteStaff(input) {
    const user = {
      id: `u-${Date.now()}`,
      name: String(input.name || "").trim() || "New admin",
      email: String(input.email || "").trim().toLowerCase(),
      phone: input.phone || "",
      role: input.role || db.roles[0]?.name || "Support Agent",
      status: "invited",
      lastActive: "never",
      added: new Date().toISOString().slice(0, 10),
      img: "/images/avatar-sample.webp",
      note: input.note || "Invite pending",
    };
    commit({ ...db, staff: [user, ...db.staff] }, { who: "You", what: `invited ${user.email} as ${user.role}`, tone: "blue" });
    return user;
  },

  updateStaff(id, patch) {
    const user = db.staff.find((u) => u.id === id);
    if (!user) return;
    commit(
      { ...db, staff: db.staff.map((u) => (u.id === id ? { ...u, ...patch } : u)) },
      { who: "You", what: `updated ${user.name}${patch.role ? ` → ${patch.role}` : ""}`, tone: "blue" },
    );
  },

  toggleStaffStatus(id) {
    const user = db.staff.find((u) => u.id === id);
    if (!user) return;
    const disable = user.status !== "disabled";
    commit(
      { ...db, staff: db.staff.map((u) => (u.id === id ? { ...u, status: disable ? "disabled" : "active" } : u)) },
      { who: "You", what: `${disable ? "disabled" : "re-activated"} ${user.name}`, tone: disable ? "red" : "emerald" },
    );
  },

  removeStaff(id) {
    const user = db.staff.find((u) => u.id === id);
    if (!user) return;
    commit({ ...db, staff: db.staff.filter((u) => u.id !== id) }, { who: "You", what: `removed admin ${user.name}`, tone: "red" });
  },

  // ------------------------------------------------------ home page content --
  updateHomeContent(path, value) {
    commit({ ...db, home: setPath(db.home, path, value) }, null);
  },

  // Bulk save (called once from the CMS "Publish" button)
  saveHomeContent(nextHome) {
    commit({ ...db, home: nextHome, homeDraft: null }, { who: "You", what: "published home page changes", tone: "blue" });
  },

  toggleHomeSection(sectionId) {
    const sections = (db.home.sections || []).map((s) =>
      s.id === sectionId ? { ...s, enabled: !s.enabled } : s,
    );
    commit({ ...db, home: { ...db.home, sections } }, null);
  },

  resetHomeContent() {
    commit({ ...db, home: DEFAULT_HOME_CONTENT }, { who: "You", what: "reset home page content to defaults", tone: "amber" });
  },

  // ---------------------------------------------------- page builder (CMS) --
  saveDesign(nextDesign) {
    commit(
      { ...db, design: { ...nextDesign, publishedAt: new Date().toISOString() } },
      { who: "You", what: "published a new home page layout", tone: "blue" },
    );
  },

  resetDesign() {
    commit({ ...db, design: DEFAULT_DESIGN }, { who: "You", what: "reset the home page builder", tone: "amber" });
  },

  getDesign() {
    return getSnapshot().design;
  },

  resetDemoData() {
    db = SEED();
    persist();
    return db;
  },
};

// ------------------------------------------------------------------ helpers --
export function inr(value, compact = false) {
  if (compact && value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (compact && value >= 1000) return `₹${(value / 1000).toFixed(0)}k`;
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

export function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
}

// ------------------------------------------------------------- permissions --
export function roleByName(roles, name) {
  return roles.find((r) => r.name === name) || null;
}

export function can(roles, roleName, permission) {
  const role = roleByName(roles, roleName);
  if (!role) return false;
  return !!role.permissions?.[permission];
}

export function landingFor(roles, roleName) {
  return roleByName(roles, roleName)?.landing || "overview";
}

export function visibleModules(roles, roleName) {
  const role = roleByName(roles, roleName);
  if (!role) return [];
  return Object.keys(role.permissions).filter((k) => k.endsWith(".view") && role.permissions[k]).map((k) => k.split(".")[0]);
}

export function homeContent() {
  return getSnapshot().home;
}
