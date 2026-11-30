// Defaults for everything editable on the customer home page.
// The admin CMS (Settings → Home page CMS) writes overrides on top of this
// object, so content changes never require a code edit.

export const DEFAULT_HOME_CONTENT = {
  announcement: {
    enabled: true,
    text: "NEW OFFER COMMIING SOON",
    tone: "dark",
  },
  hero: {
    badge1: "👋 Welcome Back",
    badge2: "Verified User",
    line1: "{name} ✦",
    line2: "Your Clothes...",
    line3: "Our Priority!",
    subtitle: "Find the best laundry near you in {city}. Clean • Fresh • On Time — pickup from your doorstep in 30 minutes.",
    searchPlaceholder: "Search laundry services...",
    searchCta: "Search",
    image: "/images/landing-fresh.webp",
    imageBadge: "Freshness in Every Wash",
    imageRating: "4.8",
    floatingOfferTitle: "10% OFF",
    floatingOfferCode: "WELCOME10",
  },
  stats: {
    users: { value: "12k+", label: "Happy Users", rating: "4.8", ratingLabel: "Rating" },
    partners: { value: "120+", label: "Partners", note: "Near {city}" },
    pickup: { value: "30 Min Pickup", label: "Express Delivery" },
  },
  howItWorks: {
    title: "How it works",
    highlight: "— 3 Simple Steps",
    steps: [
      { n: "01", title: "Book in 30 Seconds", text: "Choose your laundry partner & service. Pay online or via wallet.", tone: "blue" },
      { n: "02", title: "We Pickup at Doorstep", text: "Our delivery partner picks up your clothes from home. Free pickup!", tone: "orange" },
      { n: "03", title: "Fresh Delivery in 24 hrs", text: "Clean, pressed & packed fresh. Delivered to your door, on time.", tone: "emerald" },
    ],
  },
  offers: {
    title: "Offers & Deals for You",
    items: [
      { code: "WELCOME10", title: "10% OFF First Order", text: "Up to ₹150 off • Min ₹299", tone: "orange" },
      { code: "FREEPICKUP", title: "Free Pickup & Delivery", text: "On all orders above ₹199", tone: "blue" },
      { code: "WASH3GET1", title: "Buy 3kg Get 1kg Free", text: "Every Monday • Bhubaneswar", tone: "violet" },
    ],
  },
  howItWorksCta: { text: "Book Now", to: "partners" },

  trustStrip: [
    { title: "100% Secure", text: "& Trusted", icon: "shield", tone: "blue" },
    { title: "Trusted", text: "Partners", icon: "badge", tone: "indigo" },
    { title: "24/7", text: "Support", icon: "headset", tone: "orange" },
    { title: "Fresh Clothes,", text: "Happier You", icon: "heart", tone: "rose" },
  ],

  footer: {
    text: "BB LaundryLink — Your Laundry, Our Care ❤️",
    sub: "Made for Smart City Bhubaneswar",
  },

  theme: {
    primary: "#2563EB",
    accent: "#F97316",
    canvas: "#EEF6FF",
  },

  seo: {
    title: "BB LaundryLink — Find. Compare. Book.",
    description: "Find and compare laundry services in Bhubaneswar. Discover local partners for wash and fold, ironing, dry cleaning, and home pickup.",
    keywords: "laundry bhubaneswar, wash and fold, dry cleaning, ironing, laundry pickup",
  },

  // content blocks can be reordered / hidden from the CMS
  sections: [
    { id: "hero", label: "Hero & search", enabled: true },
    { id: "stats", label: "Stats strip", enabled: true },
    { id: "partners", label: "Partner spotlight", enabled: true },
    { id: "howItWorks", label: "How it works", enabled: true },
    { id: "offers", label: "Offers & deals", enabled: true },
    { id: "trust", label: "Trust strip", enabled: true },
    { id: "footer", label: "Footer note", enabled: true },
  ],
};

// The admin UI renders editors from this schema, so adding a field is a data
// change — not a component change.
export const CMS_SCHEMA = [
  {
    id: "announcement", label: "Announcement bar", icon: "megaphone",
    hint: "Dark pill directly under the navbar",
    fields: [
      { path: "announcement.enabled", label: "Show announcement", type: "toggle" },
      { path: "announcement.text", label: "Announcement text", type: "text", max: 60 },
      { path: "announcement.tone", label: "Style", type: "select", options: ["dark", "blue", "orange", "emerald"] },
    ],
  },
  {
    id: "hero", label: "Hero section", icon: "sparkles",
    hint: "The big headline card with search",
    fields: [
      { path: "hero.badge1", label: "Badge 1", type: "text" },
      { path: "hero.badge2", label: "Badge 2", type: "text" },
      { path: "hero.line1", label: "Headline line 1", type: "text", hint: "Use {name} for the customer's first name" },
      { path: "hero.line2", label: "Headline line 2 (blue gradient)", type: "text" },
      { path: "hero.line3", label: "Headline line 3 (orange gradient)", type: "text" },
      { path: "hero.subtitle", label: "Subtitle", type: "textarea", hint: "Use {city} for the selected city" },
      { path: "hero.searchPlaceholder", label: "Search placeholder", type: "text" },
      { path: "hero.searchCta", label: "Search button label", type: "text" },
      { path: "hero.image", label: "Hero image path", type: "text" },
      { path: "hero.imageBadge", label: "Image badge text", type: "text" },
      { path: "hero.floatingOfferTitle", label: "Floating offer title", type: "text" },
      { path: "hero.floatingOfferCode", label: "Floating offer code", type: "text" },
    ],
  },
  {
    id: "stats", label: "Stats strip", icon: "activity",
    hint: "Happy users, partners and pickup promise",
    fields: [
      { path: "stats.users.value", label: "Users value", type: "text" },
      { path: "stats.users.label", label: "Users label", type: "text" },
      { path: "stats.users.rating", label: "Rating value", type: "text" },
      { path: "stats.partners.value", label: "Partners value", type: "text" },
      { path: "stats.partners.label", label: "Partners label", type: "text" },
      { path: "stats.pickup.value", label: "Pickup value", type: "text" },
      { path: "stats.pickup.label", label: "Pickup label", type: "text" },
    ],
  },
  {
    id: "howItWorks", label: "How it works", icon: "layers",
    hint: "Three step cards",
    fields: [
      { path: "howItWorks.title", label: "Section title", type: "text" },
      { path: "howItWorks.highlight", label: "Highlighted suffix", type: "text" },
      { path: "howItWorks.steps", label: "Steps", type: "list", itemLabel: "title", template: { n: "", title: "", text: "", tone: "blue" } },
    ],
  },
  {
    id: "offers", label: "Offers & deals", icon: "percent",
    hint: "Coupon cards shown to customers",
    fields: [
      { path: "offers.title", label: "Section title", type: "text" },
      { path: "offers.items", label: "Offer cards", type: "list", itemLabel: "title", template: { code: "", title: "", text: "", tone: "orange" } },
    ],
  },
  {
    id: "trust", label: "Trust strip", icon: "shieldCheck",
    hint: "Four reassurance items",
    fields: [
      { path: "trustStrip", label: "Items", type: "list", itemLabel: "title", template: { title: "", text: "", icon: "shield", tone: "blue" } },
    ],
  },
  {
    id: "footer", label: "Footer note", icon: "type",
    hint: "Small text at the bottom of the home page",
    fields: [
      { path: "footer.text", label: "Footer text", type: "text" },
      { path: "footer.sub", label: "Footer subtext", type: "text" },
    ],
  },
  {
    id: "theme", label: "Brand colours", icon: "palette",
    hint: "Canvas and accent colours for the customer view",
    fields: [
      { path: "theme.primary", label: "Primary", type: "color" },
      { path: "theme.accent", label: "Accent", type: "color" },
      { path: "theme.canvas", label: "Canvas", type: "color" },
    ],
  },
  {
    id: "seo", label: "SEO & metadata", icon: "globe",
    hint: "Browser tab title and search description",
    fields: [
      { path: "seo.title", label: "Page title", type: "text" },
      { path: "seo.description", label: "Meta description", type: "textarea" },
      { path: "seo.keywords", label: "Keywords", type: "text" },
    ],
  },
];

export const TONE_OPTIONS = ["blue", "sky", "orange", "emerald", "violet", "indigo", "amber", "rose", "dark"];

export const ICON_OPTIONS = ["shield", "badge", "headset", "heart", "sparkles", "star", "truck", "clock", "wallet", "gift"];

export function getPath(object, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), object);
}

export function setPath(object, path, value) {
  const keys = path.split(".");
  const clone = Array.isArray(object) ? [...object] : { ...object };
  let cursor = clone;
  keys.forEach((key, i) => {
    if (i === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    const current = cursor[key];
    cursor[key] = Array.isArray(current) ? [...current] : { ...(current || {}) };
    cursor = cursor[key];
  });
  return clone;
}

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
