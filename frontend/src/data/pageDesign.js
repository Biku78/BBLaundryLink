// Dynamic home page content: page blocks + global theme.
// Everything the builder renders is derived from this file, so new block types
// or fields are data changes only.

export const BLOCK_TYPES = {
  heroBento: {
    id: "heroBento", label: "Hero bento (full)", icon: "sparkles", group: "Hero",
    hint: "Welcome card + laundry photo",
    create: () => ({
      badge1: "👋 Welcome Back", badge2: "Verified User",
      line1: "{name} ✦", line2: "Your Clothes...", line3: "Our Priority!",
      subtitle: "Find the best laundry near you in {city}. Clean • Fresh • On Time — pickup from your doorstep in 30 minutes.",
      searchPlaceholder: "Search laundry services...", searchCta: "Search",
      image: "/images/landing-fresh.webp", imageBadge: "Freshness in Every Wash",
      floatingOfferTitle: "10% OFF", floatingOfferCode: "WELCOME10",
      showSearch: true, showStats: true, statsUsers: "12k+ Happy Users", statsRating: "4.8 Rating", statsPickup: "30 Min Pickup", statsDelivery: "Express delivery", imageRating: "4.8",
    }),
    fields: [
      { key: "badge1", label: "Badge 1", type: "text" },
      { key: "badge2", label: "Badge 2", type: "text" },
      { key: "line1", label: "Headline 1", type: "text", hint: "{name} = customer name" },
      { key: "line2", label: "Headline 2 (blue gradient)", type: "text" },
      { key: "line3", label: "Headline 3 (orange gradient)", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea", hint: "{city} = selected city" },
      { key: "searchPlaceholder", label: "Search placeholder", type: "text" },
      { key: "searchCta", label: "Search button", type: "text" },
      { key: "image", label: "Image", type: "image" },
      { key: "imageBadge", label: "Image badge", type: "text" },
      { key: "floatingOfferTitle", label: "Floating offer title", type: "text" },
      { key: "floatingOfferCode", label: "Floating offer code", type: "text" },
      { key: "showSearch", label: "Show search bar", type: "toggle" },
      { key: "showStats", label: "Show stats row", type: "toggle" },
      { key: "statsUsers", label: "Users statistic", type: "text" },
      { key: "statsRating", label: "Rating statistic", type: "text" },
      { key: "statsPickup", label: "Pickup statistic", type: "text" },
      { key: "statsDelivery", label: "Delivery statistic", type: "text" },
      { key: "imageRating", label: "Image rating", type: "text" },
    ],
  },

  heroCenter: {
    id: "heroCenter", label: "Hero centred", icon: "type", group: "Hero",
    hint: "Big centred headline, no image",
    create: () => ({
      eyebrow: "Bhubaneswar's laundry network",
      title: "Fresh clothes, {city}",
      titleAccent: "delivered in 24 hours",
      subtitle: "Compare laundry partners near you and book a doorstep pickup in under 30 seconds.",
      primaryLabel: "Book a pickup", primaryTo: "partners",
      secondaryLabel: "See offers", secondaryTo: "offers",
      align: "center",
    }),
    fields: [
      { key: "eyebrow", label: "Small eyebrow text", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "titleAccent", label: "Title accent (gradient)", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      { key: "primaryLabel", label: "Primary button", type: "text" },
      { key: "primaryTo", label: "Primary target", type: "select", options: ["partners", "offers", "how-it-works"] },
      { key: "secondaryLabel", label: "Secondary button", type: "text" },
      { key: "secondaryTo", label: "Secondary target", type: "select", options: ["partners", "offers", "how-it-works"] },
      { key: "align", label: "Alignment", type: "select", options: ["center", "left"] },
    ],
  },

  stats: {
    id: "stats", label: "Stats strip", icon: "activity", group: "Proof",
    hint: "Happy users, partners, delivery promise",
    create: () => ({
      items: [
        { value: "12k+", label: "Happy Users", note: "★ 4.8 Rating" },
        { value: "120+", label: "Partners", note: "Near {city}" },
        { value: "30 Min", label: "Pickup", note: "Express delivery" },
      ],
    }),
    fields: [
      { key: "items", label: "Stats", type: "repeater", itemLabel: "label", template: { value: "", label: "", note: "" } },
    ],
  },

  marquee: {
    id: "marquee", label: "Scrolling ticker", icon: "marquee", group: "Proof",
    hint: "Dark strip with moving text",
    create: () => ({
      items: ["✦ 100% Secure & Trusted", "✦ 24/7 Support", "✦ Free Pickup in {city}", "✦ Fresh Clothes, Happier You", "✦ 120+ Verified Partners", "✦ Express 30 Min Delivery"],
    }),
    fields: [
      { key: "items", label: "Ticker lines", type: "stringList", placeholder: "✦ Your message" },
    ],
  },

  categories: {
    id: "categories", label: "Service categories", icon: "grid", group: "Content",
    hint: "Pill cards for each service",
    create: () => ({
      title: "What do you need today?",
      items: [
        { label: "Wash & Fold", price: "From ₹45/kg", tone: "blue" },
        { label: "Ironing", price: "From ₹20/pc", tone: "orange" },
        { label: "Dry Cleaning", price: "From ₹100/kg", tone: "sky" },
        { label: "Shoe Care", price: "From ₹149/pair", tone: "emerald" },
      ],
    }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "items", label: "Categories", type: "repeater", itemLabel: "label", template: { label: "", price: "", tone: "blue" } },
    ],
  },

  text: {
    id: "text", label: "Text block", icon: "type", group: "Content",
    hint: "Heading + paragraph",
    create: () => ({ title: "Why BB LaundryLink", body: "Write anything here — announcements, city pages, service details.", align: "left" }),
    fields: [
      { key: "title", label: "Heading", type: "text" },
      { key: "body", label: "Body", type: "textarea" },
      { key: "align", label: "Alignment", type: "select", options: ["left", "center"] },
    ],
  },

  imageText: {
    id: "imageText", label: "Image + text", icon: "image", group: "Content",
    hint: "Photo on one side, copy on the other",
    create: () => ({
      title: "Your clothes deserve expert care",
      body: "Every partner is verified, insured and rated by real customers.",
      image: "/images/bento-ecowash.webp",
      imageSide: "right",
    }),
    fields: [
      { key: "title", label: "Heading", type: "text" },
      { key: "body", label: "Body", type: "textarea" },
      { key: "image", label: "Image", type: "image" },
      { key: "imageSide", label: "Image side", type: "select", options: ["left", "right"] },
    ],
  },

  howItWorks: {
    id: "howItWorks", label: "How it works", icon: "layers", group: "Content",
    hint: "Numbered step cards",
    create: () => ({
      title: "How it works",
      highlight: "— 3 Simple Steps",
      steps: [
        { n: "01", title: "Book in 30 Seconds", text: "Choose your laundry partner & service. Pay online or via wallet.", tone: "blue" },
        { n: "02", title: "We Pickup at Doorstep", text: "Our delivery partner picks up your clothes from home. Free pickup!", tone: "orange" },
        { n: "03", title: "Fresh Delivery in 24 hrs", text: "Clean, pressed & packed fresh. Delivered to your door, on time.", tone: "emerald" },
      ],
    }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "highlight", label: "Highlighted suffix", type: "text" },
      { key: "steps", label: "Steps", type: "repeater", itemLabel: "title", template: { n: "", title: "", text: "", tone: "blue" } },
    ],
  },

  offers: {
    id: "offers", label: "Offer cards", icon: "percent", group: "Content",
    hint: "Gradient coupon cards",
    create: () => ({
      title: "Offers & Deals for You",
      items: [
        { code: "WELCOME10", title: "10% OFF First Order", text: "Up to ₹150 off • Min ₹299", tone: "orange" },
        { code: "FREEPICKUP", title: "Free Pickup & Delivery", text: "On all orders above ₹199", tone: "blue" },
        { code: "WASH3GET1", title: "Buy 3kg Get 1kg Free", text: "Every Monday • {city}", tone: "violet" },
      ],
    }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "items", label: "Offers", type: "repeater", itemLabel: "title", template: { code: "", title: "", text: "", tone: "orange" } },
    ],
  },

  trust: {
    id: "trust", label: "Trust strip", icon: "shieldCheck", group: "Proof",
    hint: "Four reassurance items",
    create: () => ({
      items: [
        { title: "100% Secure", text: "& Trusted", icon: "shield", tone: "blue" },
        { title: "Trusted", text: "Partners", icon: "badge", tone: "indigo" },
        { title: "24/7", text: "Support", icon: "headset", tone: "orange" },
        { title: "Fresh Clothes,", text: "Happier You", icon: "heart", tone: "rose" },
      ],
    }),
    fields: [
      { key: "items", label: "Items", type: "repeater", itemLabel: "title", template: { title: "", text: "", icon: "shield", tone: "blue" } },
    ],
  },

  partners: {
    id: "partners", label: "Partner spotlight", icon: "store", group: "Content",
    hint: "Live partner cards from the admin list",
    create: () => ({ title: "Top laundry partners near you", highlight: "in {city}", limit: 4, showOffers: true }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "highlight", label: "Gradient suffix", type: "text" },
      { key: "limit", label: "How many partners", type: "number" },
      { key: "showOffers", label: "Show offer badge", type: "toggle" },
    ],
  },

  cta: {
    id: "cta", label: "Call to action", icon: "megaphone", group: "Conversion",
    hint: "Bold banner with a button",
    create: () => ({
      title: "Ready for fresh clothes?",
      subtitle: "Doorstep pickup in 30 minutes across Bhubaneswar.",
      buttonLabel: "Book now",
      buttonTo: "partners",
      style: "gradient",
    }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "text" },
      { key: "buttonLabel", label: "Button label", type: "text" },
      { key: "buttonTo", label: "Button target", type: "select", options: ["partners", "offers", "how-it-works"] },
      { key: "style", label: "Background", type: "select", options: ["gradient", "dark", "soft"] },
    ],
  },

  banner: {
    id: "banner", label: "Announcement banner", icon: "megaphone", group: "Content",
    hint: "Coloured strip with a message",
    create: () => ({ text: "NEW OFFER COMMIING SOON", tone: "dark", linkLabel: "", linkTo: "offers" }),
    fields: [
      { key: "text", label: "Message", type: "text" },
      { key: "tone", label: "Colour", type: "select", options: ["dark", "blue", "orange", "emerald", "violet"] },
      { key: "linkLabel", label: "Link label (optional)", type: "text" },
      { key: "linkTo", label: "Link target", type: "select", options: ["offers", "partners", "how-it-works"] },
    ],
  },

  image: {
    id: "image", label: "Image", icon: "image", group: "Media",
    hint: "Full width picture with caption",
    create: () => ({ src: "/images/bento-hero.webp", caption: "", radius: "rounded-[32px]", height: "h-64" }),
    fields: [
      { key: "src", label: "Image", type: "image" },
      { key: "caption", label: "Caption", type: "text" },
      { key: "height", label: "Height", type: "select", options: ["h-40", "h-64", "h-80", "h-[420px]"] },
    ],
  },

  newsletter: {
    id: "newsletter", label: "Newsletter signup", icon: "mail", group: "Conversion",
    hint: "Email capture card",
    create: () => ({ title: "Get offers first", subtitle: "Join the list for laundry deals in Bhubaneswar.", buttonLabel: "Subscribe", placeholder: "you@email.com" }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "text" },
      { key: "placeholder", label: "Input placeholder", type: "text" },
      { key: "buttonLabel", label: "Button label", type: "text" },
    ],
  },

  faq: {
    id: "faq", label: "FAQ", icon: "help", group: "Content",
    hint: "Expandable questions",
    create: () => ({
      title: "Frequently asked",
      items: [
        { q: "How fast is pickup?", a: "Usually within 30 minutes of booking." },
        { q: "Which areas are covered?", a: "All of Bhubaneswar with more cities coming soon." },
        { q: "What if I am not satisfied?", a: "We arrange a free re-wash within 48 hours." },
      ],
    }),
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "items", label: "Questions", type: "repeater", itemLabel: "q", template: { q: "", a: "" } },
    ],
  },

  divider: {
    id: "divider", label: "Divider", icon: "minus", group: "Layout",
    hint: "Thin spacing line",
    create: () => ({ style: "line" }),
    fields: [{ key: "style", label: "Style", type: "select", options: ["line", "space", "dashed"] }],
  },

  columns: {
    id: "columns", label: "Feature columns", icon: "columns", group: "Layout",
    hint: "2–3 columns of icon + text",
    create: () => ({
      items: [
        { title: "Verified partners", text: "Every shop is inspected before it goes live.", icon: "badge" },
        { title: "Live tracking", text: "Follow your order from pickup to delivery.", icon: "truck" },
        { title: "Fair prices", text: "Compare rates before you book.", icon: "wallet" },
      ],
    }),
    fields: [
      { key: "items", label: "Columns", type: "repeater", itemLabel: "title", template: { title: "", text: "", icon: "badge" } },
    ],
  },
};

export const BLOCK_GROUPS = [
  { id: "Hero", label: "Hero", types: ["heroBento", "heroCenter"] },
  { id: "Proof", label: "Proof & trust", types: ["stats", "marquee", "trust"] },
  { id: "Content", label: "Content", types: ["categories", "partners", "text", "imageText", "howItWorks", "offers", "faq", "banner", "columns"] },
  { id: "Conversion", label: "Conversion", types: ["cta", "newsletter"] },
  { id: "Media", label: "Media", types: ["image"] },
  { id: "Layout", label: "Layout", types: ["divider"] },
];

// Legacy anchors so existing nav links keep working, plus stable ids for the rest.
export const BLOCK_ANCHORS = {
  partners: "partners",
  howItWorks: "how-it-works",
  offers: "offers",
  heroBento: "home",
  heroCenter: "home",
};

export function anchorId(block) {
  return BLOCK_ANCHORS[block.type] || `block-${block.id}`;
}

/** Nav entries derived from the published blocks — nothing hard-coded. */
export function navFromBlocks(blocks = [], override) {
  const enabled = blocks.filter((b) => b.enabled !== false);
  if (override?.items?.length) {
    const byTarget = new Map();
    enabled.forEach((b) => byTarget.set(anchorId(b), b));
    return override.items
      .map((item) => {
        const key = item.to === "how-it-works" ? "how-it-works" : item.to;
        const block = byTarget.get(key);
        if (item.to !== "home" && !block) return null;
        return { id: key, label: item.label, blockId: block?.id || null };
      })
      .filter(Boolean);
  }
  const seen = new Set();
  const out = [];
  enabled.forEach((b) => {
    const id = anchorId(b);
    if (id === "home" || seen.has(id)) return;
    seen.add(id);
    out.push({ id, label: b.label || BLOCK_TYPES[b.type]?.label || b.type, blockId: b.id });
  });
  return out;
}

let seq = 0;
export function newBlock(type) {
  const def = BLOCK_TYPES[type];
  if (!def) return null;
  seq += 1;
  return {
    id: `blk-${Date.now()}-${seq}`,
    type,
    label: def.label,
    enabled: true,
    ...def.create(),
  };
}

export function defaultBlocks() {
  return [
    { ...newBlock("heroBento"), id: "blk-hero", label: "Hero bento" },
    { ...newBlock("marquee"), id: "blk-marquee", label: "Scrolling ticker" },
    { ...newBlock("categories"), id: "blk-categories", label: "Service categories" },
    { ...newBlock("partners"), id: "blk-partners", label: "Partner spotlight" },
    { ...newBlock("howItWorks"), id: "blk-how", label: "How it works" },
    { ...newBlock("offers"), id: "blk-offers", label: "Offer cards" },
    { ...newBlock("trust"), id: "blk-trust", label: "Trust strip" },
  ];
}

// ---------------------------------------------------------------- presets --
export const THEME_PRESETS = {
  "bb-blue": {
    label: "BB Classic", swatch: ["#2563EB", "#F97316", "#EEF6FF"],
    theme: { primary: "#2563EB", primaryDark: "#1D4ED8", accent: "#F97316", canvas: "#EEF6FF", surface: "#FFFFFF", text: "#0F172A", muted: "#64748B", radius: 28, density: "comfortable", fontDisplay: "Outfit", fontBody: "'Plus Jakarta Sans'" },
  },
  sunset: {
    label: "Sunset", swatch: ["#EA580C", "#DB2777", "#FFF7ED"],
    theme: { primary: "#EA580C", primaryDark: "#C2410C", accent: "#DB2777", canvas: "#FFF7ED", surface: "#FFFFFF", text: "#1C1917", muted: "#78716C", radius: 26, density: "comfortable", fontDisplay: "Outfit", fontBody: "'Plus Jakarta Sans'" },
  },
  forest: {
    label: "Forest fresh", swatch: ["#059669", "#0EA5E9", "#F0FDF4"],
    theme: { primary: "#059669", primaryDark: "#047857", accent: "#0EA5E9", canvas: "#F0FDF4", surface: "#FFFFFF", text: "#052E16", muted: "#4B5563", radius: 30, density: "airy", fontDisplay: "Outfit", fontBody: "'Plus Jakarta Sans'" },
  },
  midnight: {
    label: "Midnight premium", swatch: ["#6366F1", "#F59E0B", "#0B1120"],
    theme: { primary: "#6366F1", primaryDark: "#4F46E5", accent: "#F59E0B", canvas: "#0B1120", surface: "#151C2C", text: "#F8FAFC", muted: "#94A3B8", radius: 24, density: "compact", fontDisplay: "Outfit", fontBody: "'Plus Jakarta Sans'" },
  },
  candy: {
    label: "Candy soft", swatch: ["#8B5CF6", "#EC4899", "#F5F3FF"],
    theme: { primary: "#8B5CF6", primaryDark: "#7C3AED", accent: "#EC4899", canvas: "#F5F3FF", surface: "#FFFFFF", text: "#1E1B4B", muted: "#6B7280", radius: 34, density: "airy", fontDisplay: "Outfit", fontBody: "'Plus Jakarta Sans'" },
  },
};

export const FONT_OPTIONS = [
  { value: "Outfit", label: "Outfit (brand)" },
  { value: "'Plus Jakarta Sans'", label: "Plus Jakarta Sans" },
  { value: "system-ui", label: "System UI" },
  { value: "Georgia", label: "Georgia (serif)" },
];

export const RADIUS_OPTIONS = [0, 8, 16, 24, 28, 32, 40];
export const DENSITY_OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "airy", label: "Airy" },
];

export const DEFAULT_THEME = THEME_PRESETS["bb-blue"].theme;

export const DEFAULT_SEO = {
  title: "BB LaundryLink — Find. Compare. Book.",
  description: "Find and compare laundry services in Bhubaneswar. Discover local partners for wash and fold, ironing, dry cleaning, and home pickup.",
  ogImage: "/images/landing-fresh.webp",
  keywords: "laundry bhubaneswar, wash and fold, dry cleaning, ironing, laundry pickup",
  favicon: "/favicon.svg",
  twitterHandle: "@bbll",
  noIndex: false,
};

export const DEFAULT_FOOTER = {
  text: "BB LaundryLink — Your Laundry, Our Care ❤️",
  sub: "Made for Smart City Bhubaneswar",
  links: [
    { label: "Privacy", to: "/privacy" },
    { label: "Terms", to: "/terms" },
    { label: "Support", to: "/support" },
  ],
  showLinks: true,
};

export const DEFAULT_NAV = {
  items: [
    { label: "Home", to: "home" },
    { label: "Partners", to: "partners" },
    { label: "How it Works", to: "how-it-works" },
    { label: "Offers", to: "offers" },
  ],
  showLocation: true,
  showBell: true,
  ctaLabel: "Book Now",
};

export const DEFAULT_DESIGN = {
  blocks: defaultBlocks(),
  theme: { ...DEFAULT_THEME },
  seo: { ...DEFAULT_SEO },
  footer: { ...DEFAULT_FOOTER },
  nav: { ...DEFAULT_NAV },
  publishedAt: null,
};

// ------------------------------------------------------------- utilities --
export function deepMerge(base, override) {
  if (Array.isArray(base)) return Array.isArray(override) ? override : base;
  if (base && typeof base === "object") {
    if (!override || typeof override !== "object") return base;
    return Object.keys({ ...base, ...override }).reduce((acc, key) => {
      acc[key] = key in base ? deepMerge(base[key], override[key]) : override[key];
      return acc;
    }, {});
  }
  return override === undefined ? base : override;
}

export function getPath(object, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), object);
}

export function setPath(object, path, value) {
  const keys = path.split(".");
  const clone = Array.isArray(object) ? [...object] : { ...object };
  let cursor = clone;
  keys.forEach((key, i) => {
    if (i === keys.length - 1) { cursor[key] = value; return; }
    const current = cursor[key];
    cursor[key] = Array.isArray(current) ? [...current] : { ...(current || {}) };
    cursor = cursor[key];
  });
  return clone;
}

/** Converts hex + opacity into rgba so tints follow the chosen brand colour. */
export function tint(hex, alpha) {
  const clean = String(hex || "#2563EB").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(37,99,235,${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Inline CSS variables — this is what makes colour/typography dynamic. */
export function themeVars(theme = DEFAULT_THEME) {
  const t = { ...DEFAULT_THEME, ...theme };
  const space = { compact: 0.75, comfortable: 1, airy: 1.3 }[t.density] || 1;
  return {
    "--bb-primary": t.primary,
    "--bb-primary-soft": tint(t.primary, 0.12),
    "--bb-primary-line": tint(t.primary, 0.28),
    "--bb-accent": t.accent,
    "--bb-accent-soft": tint(t.accent, 0.14),
    "--bb-canvas": t.canvas,
    "--bb-surface": t.surface,
    "--bb-text": t.text,
    "--bb-muted": t.muted,
    "--bb-radius": `${t.radius}px`,
    "--bb-gap": `${Math.round(16 * space)}px`,
    "--bb-section-gap": `${Math.round(24 * space)}px`,
    "--bb-pad": `${Math.round(20 * space)}px`,
    "--bb-font-display": t.fontDisplay,
    "--bb-font-body": t.fontBody,
  };
}
