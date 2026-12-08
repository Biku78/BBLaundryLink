// Role & permission catalog for the admin console.
// Everything here is a *default* — once saved, the live values come from
// services/adminApi.js (db.rbac), so future changes need zero code edits.

export const MODULES = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "orders", label: "Orders", icon: "package" },
  { id: "partners", label: "Partners", icon: "store" },
  { id: "customers", label: "Customers", icon: "users" },
  { id: "services", label: "Services & pricing", icon: "sliders" },
  { id: "offers", label: "Offers & coupons", icon: "percent" },
  { id: "payments", label: "Payments & payouts", icon: "wallet" },
  { id: "reviews", label: "Reviews", icon: "star" },
  { id: "cms", label: "Home page CMS", icon: "layout" },
  { id: "roles", label: "Roles & permissions", icon: "shield" },
  { id: "staff", label: "Admin users", icon: "userCog" },
  { id: "settings", label: "Platform settings", icon: "settings" },
];

// Two actions per module keeps the matrix readable while still being explicit.
export const ACTIONS = [
  { id: "view", label: "View" },
  { id: "manage", label: "Manage" },
];

export const PERMISSIONS = MODULES.flatMap((m) =>
  ACTIONS.map((a) => ({
    key: `${m.id}.${a.id}`,
    module: m.id,
    action: a.id,
    label: `${a.label} ${m.label}`,
  })),
);

export const PERMISSION_KEYS = PERMISSIONS.map((p) => p.key);

const ALL = true;
const set = (keys) => Object.fromEntries(PERMISSION_KEYS.map((k) => [k, keys.includes(k)]));

const expand = (modules, actions = ["view", "manage"]) =>
  modules.flatMap((m) => actions.map((a) => `${m}.${a}`));

export const DEFAULT_ROLES = [
  {
    id: "role-super",
    name: "Super Admin",
    description: "Full control of the platform. Cannot be deleted.",
    tone: "violet",
    system: true,
    landing: "overview",
    permissions: set(PERMISSION_KEYS),
  },
  {
    id: "role-ops",
    name: "Operations Manager",
    description: "Runs day-to-day orders, partners and reviews.",
    tone: "blue",
    system: false,
    landing: "overview",
    permissions: set([
      "overview.view",
      ...expand(["orders", "partners", "customers", "services", "offers", "reviews", "cms"]),
      "settings.view",
    ]),
  },
  {
    id: "role-finance",
    name: "Finance",
    description: "Settlements, commissions and refunds. No content editing.",
    tone: "emerald",
    system: false,
    landing: "payments",
    permissions: set([
      "overview.view", "orders.view", "orders.manage",
      "partners.view", "payments.view", "payments.manage",
      "customers.view", "settings.view",
    ]),
  },
  {
    id: "role-support",
    name: "Support Agent",
    description: "Helps customers, tracks orders, moderates complaints.",
    tone: "orange",
    system: false,
    landing: "orders",
    permissions: set([
      "overview.view", "orders.view", "orders.manage",
      "customers.view", "customers.manage",
      "reviews.view", "reviews.manage",
    ]),
  },
  {
    id: "role-cms",
    name: "CMS Editor",
    description: "Owns the home page content and offers. No money access.",
    tone: "sky",
    system: false,
    landing: "cms",
    permissions: set([
      "overview.view", "cms.view", "cms.manage",
      "offers.view", "offers.manage",
    ]),
  },
];

export const DEFAULT_STAFF = [
  {
    id: "u-1", name: "Rakesh Panda", email: "admin@bbll.in", phone: "98610 00001",
    role: "Super Admin", status: "active", lastActive: "now", added: "2025-06-01",
    img: "/images/avatar-sample.webp", note: "Platform owner",
  },
  {
    id: "u-2", name: "Sasmita Rath", email: "ops@bbll.in", phone: "98610 00002",
    role: "Operations Manager", status: "active", lastActive: "12 min ago", added: "2025-08-14",
    img: "/images/avatar-sample.webp", note: "Bhubaneswar city ops",
  },
  {
    id: "u-3", name: "Nikhil Patel", email: "finance@bbll.in", phone: "98610 00003",
    role: "Finance", status: "active", lastActive: "2 hrs ago", added: "2025-09-02",
    img: "/images/avatar-sample.webp", note: "Weekly settlement runs",
  },
  {
    id: "u-4", name: "Priyanka Das", email: "support@bbll.in", phone: "98610 00004",
    role: "Support Agent", status: "active", lastActive: "yesterday", added: "2026-01-20",
    img: "/images/avatar-sample.webp", note: "Customer care, 10am–7pm",
  },
  {
    id: "u-5", name: "Arjun Mishra", email: "content@bbll.in", phone: "98610 00005",
    role: "CMS Editor", status: "invited", lastActive: "never", added: "2026-11-20",
    img: "/images/avatar-sample.webp", note: "Invite pending",
  },
];

export const ROLE_TONES = ["violet", "blue", "emerald", "orange", "sky", "amber", "red", "slate"];

export const PRESETS = [
  { id: "full", label: "Full access", keys: PERMISSION_KEYS },
  { id: "read", label: "Read only", keys: PERMISSION_KEYS.filter((k) => k.endsWith(".view")) },
  {
    id: "content", label: "Content studio",
    keys: ["overview.view", ...expand(["cms", "offers"])],
  },
  { id: "none", label: "Clear all", keys: [] },
];

export { set as permissionSet, ALL };
