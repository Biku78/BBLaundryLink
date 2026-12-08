import { useState } from "react";
import { anchorId } from "../data/pageDesign";
import { Sparkles, Star, BadgeCheck, ShieldCheck, Headphones, Heart, Truck, Clock, Wallet, Gift, MapPin, Search, Copy, ChevronDown, ArrowRight, WashingMachine, Zap, Shirt, Footprints, Bike, Store, LayoutGrid, Package, Mail, HelpCircle, TrendingUp, Users, Timer, Percent } from "lucide-react";

const ICONS = {
  shield: ShieldCheck, badge: BadgeCheck, headset: Headphones, heart: Heart,
  sparkles: Sparkles, star: Star, truck: Truck, clock: Clock, wallet: Wallet,
  gift: Gift, mail: Mail, package: Package, store: Store, help: HelpCircle,
  trending: TrendingUp, users: Users, timer: Timer, bike: Bike,
};
const SERVICE_ICONS = [WashingMachine, Zap, Shirt, Footprints, Bike, LayoutGrid, Percent];

function Icon({ name, className }) {
  const Cmp = ICONS[name] || BadgeCheck;
  return <Cmp className={className} />;
}

const fill = (text, vars) =>
  String(text ?? "")
    .replace(/\{city\}/g, vars.city)
    .replace(/\{name\}/g, vars.name);

/* ------------------------------------------------------------------ blocks */
export function Block({ block, vars, partners = [], onAction }) {
  const v = (text) => fill(text, vars);
  switch (block.type) {
    /* ---------------------------------------------------------- heroBento -- */
    case "heroBento":
      return (
        <section className="grid lg:grid-cols-12" style={{ gap: "var(--bb-gap)" }}>
          <div className="lg:col-span-7 relative overflow-hidden" style={{ background: "var(--bb-surface)", borderRadius: "calc(var(--bb-radius) + 4px)", padding: "var(--bb-pad)", boxShadow: `0 20px 60px var(--bb-primary-soft)` }}>
            <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full" style={{ background: "var(--bb-primary-soft)", filter: "blur(38px)" }} />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-1 rounded-full" style={{ background: "var(--bb-accent-soft)", color: "var(--bb-accent)" }}>{v(block.badge1)}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-1 rounded-full" style={{ background: "var(--bb-primary-soft)", color: "var(--bb-primary)" }}><BadgeCheck className="w-3.5 h-3.5" /> {v(block.badge2)}</span>
              </div>
              <h1 className="font-display font-black text-[32px] sm:text-[50px] leading-[0.95] tracking-tight" style={{ color: "var(--bb-text)" }}>
                <span style={{ color: "var(--bb-primary)" }}>{v(block.line1)}</span><br />
                <span style={{ color: "var(--bb-primary)" }}>{v(block.line2)}</span><br />
                <span style={{ color: "var(--bb-accent)" }}>{v(block.line3)}</span>
              </h1>
              <p className="mt-3 font-medium text-sm sm:text-base max-w-md" style={{ color: "var(--bb-muted)" }}>{v(block.subtitle)}</p>

              {block.showSearch && (
                <div className="mt-5 p-2 flex flex-col sm:flex-row gap-2" style={{ background: "var(--bb-canvas)", border: "1px solid var(--bb-primary-line)", borderRadius: 999 }}>
                  <div className="flex items-center gap-2 flex-1 px-3">
                    <Search className="w-4 h-4 shrink-0" style={{ color: "var(--bb-primary)" }} />
                    <span className="text-sm font-semibold truncate" style={{ color: "var(--bb-muted)" }}>{v(block.searchPlaceholder)}</span>
                  </div>
                  <button onClick={() => onAction?.("partners")} className="font-black text-sm px-6 py-3 rounded-full text-white flex items-center justify-center gap-2" style={{ background: `linear-gradient(90deg, var(--bb-primary), var(--bb-primary-dark, var(--bb-primary)))` }}>
                    <Search className="w-4 h-4" /> {v(block.searchCta)}
                  </button>
                </div>
              )}

              {block.showStats && (
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[0, 1, 2].map((i) => <img key={i} src="/images/avatar-sample.webp" alt="" className="w-8 h-8 rounded-full border-2 object-cover" style={{ borderColor: "var(--bb-surface)" }} />)}
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-black" style={{ color: "var(--bb-text)" }}>{v(block.statsUsers)}</p>
                      <p className="text-[11px] font-semibold flex items-center gap-1" style={{ color: "var(--bb-muted)" }}><Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {v(block.statsRating)}</p>
                    </div>
                  </div>
                  <div className="h-8 w-px" style={{ background: "var(--bb-primary-line)" }} />
                  <div className="leading-tight">
                    <p className="text-sm font-black flex items-center gap-1" style={{ color: "var(--bb-text)" }}><Timer className="w-4 h-4" style={{ color: "var(--bb-primary)" }} /> {v(block.statsPickup)}</p>
                    <p className="text-[11px] font-semibold" style={{ color: "var(--bb-muted)" }}>{v(block.statsDelivery)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 relative overflow-hidden min-h-[300px]" style={{ borderRadius: "calc(var(--bb-radius) + 4px)", boxShadow: "0 20px 60px rgba(15,23,42,0.18)" }}>
            <img src={block.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,23,42,.72), rgba(15,23,42,.05), transparent)" }} />
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start gap-2">
              <span className="glass rounded-full px-3 py-1.5 text-[11px] font-black flex items-center gap-1.5" style={{ color: "var(--bb-text)" }}>
                <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--bb-accent)" }} /> {v(block.imageBadge)}
              </span>
              <span className="bg-white rounded-full px-2.5 py-1 text-[11px] font-black flex items-center gap-1 shadow text-slate-900"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {v(block.imageRating)}</span>
            </div>
            {block.floatingOfferTitle && (
              <div className="absolute bottom-4 left-4 glass rounded-2xl px-3 py-2 flex items-center gap-2">
                <Gift className="w-4 h-4" style={{ color: "var(--bb-accent)" }} />
                <div className="leading-none text-slate-900">
                  <p className="text-[11px] font-black">{v(block.floatingOfferTitle)}</p>
                  <p className="text-[10px] font-bold text-slate-500">{v(block.floatingOfferCode)}</p>
                </div>
              </div>
            )}
          </div>
        </section>
      );

    /* --------------------------------------------------------- heroCenter -- */
    case "heroCenter":
      return (
        <section className="text-center" style={{ background: "var(--bb-surface)", borderRadius: "calc(var(--bb-radius) + 4px)", padding: "calc(var(--bb-pad) * 1.6) var(--bb-pad)", boxShadow: `0 20px 60px var(--bb-primary-soft)`, textAlign: block.align === "left" ? "left" : "center" }}>
          {block.eyebrow && <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: "var(--bb-primary)" }}>{v(block.eyebrow)}</p>}
          <h1 className="font-display font-black text-[32px] sm:text-[52px] leading-[0.98] mt-2" style={{ color: "var(--bb-text)" }}>
            {v(block.title)} <span style={{ color: "var(--bb-primary)" }}>{v(block.titleAccent)}</span>
          </h1>
          <p className={`mt-3 font-medium text-sm sm:text-base ${block.align === "left" ? "" : "mx-auto"} max-w-xl`} style={{ color: "var(--bb-muted)" }}>{v(block.subtitle)}</p>
          <div className={`mt-5 flex flex-wrap gap-2 ${block.align === "left" ? "" : "justify-center"}`}>
            <button onClick={() => onAction?.(block.primaryTo)} className="font-black text-sm px-6 py-3 rounded-full text-white flex items-center gap-2" style={{ background: "var(--bb-primary)" }}>{v(block.primaryLabel)} <ArrowRight className="w-4 h-4" /></button>
            {block.secondaryLabel && (
              <button onClick={() => onAction?.(block.secondaryTo)} className="font-black text-sm px-6 py-3 rounded-full" style={{ background: "var(--bb-primary-soft)", color: "var(--bb-primary)" }}>{v(block.secondaryLabel)}</button>
            )}
          </div>
        </section>
      );

    /* -------------------------------------------------------------- stats -- */
    case "stats":
      return (
        <section className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: "var(--bb-gap)" }}>
          {(block.items || []).map((item, i) => (
            <div key={i} className="text-center" style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", padding: "var(--bb-pad)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
              <p className="font-display font-black text-2xl sm:text-3xl" style={{ color: "var(--bb-primary)" }}>{v(item.value)}</p>
              <p className="font-black text-sm mt-0.5" style={{ color: "var(--bb-text)" }}>{v(item.label)}</p>
              {item.note && <p className="text-[11px] font-semibold mt-0.5" style={{ color: "var(--bb-muted)" }}>{v(item.note)}</p>}
            </div>
          ))}
        </section>
      );

    /* ------------------------------------------------------------ marquee -- */
    case "marquee": {
      const items = block.items?.length ? block.items : [];
      return (
        <div className="overflow-hidden rounded-full py-2.5" style={{ background: "var(--bb-text)" }}>
          <div className="flex whitespace-nowrap animate-marquee gap-8 text-xs font-bold" style={{ color: "var(--bb-canvas)" }}>
            {[0, 1].map((k) => items.map((t, i) => <span key={`${k}-${i}`} className="flex items-center gap-2">{v(t)}</span>))}
          </div>
        </div>
      );
    }

    /* --------------------------------------------------------- categories -- */
    case "categories":
      return (
        <section>
          {block.title && <h2 className="font-display font-black text-xl mb-3" style={{ color: "var(--bb-text)" }}>{v(block.title)}</h2>}
          <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: "var(--bb-gap)" }}>
            {(block.items || []).map((c, i) => {
              const IconCmp = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <button key={i} onClick={() => onAction?.("partners")} className="text-left p-4" style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
                  <span className="w-10 h-10 rounded-2xl flex items-center justify-center mb-2 text-white" style={{ background: i === 0 ? "var(--bb-primary)" : i === 1 ? "var(--bb-accent)" : "var(--bb-primary-soft)", color: i > 1 ? "var(--bb-primary)" : undefined }}>
                    <IconCmp className="w-5 h-5" />
                  </span>
                  <p className="font-black text-sm" style={{ color: "var(--bb-text)" }}>{v(c.label)}</p>
                  <p className="text-[11px] font-semibold" style={{ color: "var(--bb-muted)" }}>{v(c.price)}</p>
                </button>
              );
            })}
          </div>
        </section>
      );

    /* -------------------------------------------------------------- text -- */
    case "text":
      return (
        <section style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", padding: "var(--bb-pad)", textAlign: block.align === "center" ? "center" : "left", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
          {block.title && <h2 className="font-display font-black text-xl" style={{ color: "var(--bb-text)" }}>{v(block.title)}</h2>}
          {block.body && <p className={`mt-2 text-sm font-medium leading-relaxed ${block.align === "center" ? "mx-auto max-w-2xl" : ""}`} style={{ color: "var(--bb-muted)" }}>{v(block.body)}</p>}
        </section>
      );

    /* ---------------------------------------------------------- imageText -- */
    case "imageText":
      return (
        <section className="grid sm:grid-cols-2 items-center" style={{ gap: "var(--bb-gap)" }}>
          <div className={block.imageSide === "right" ? "order-2" : ""} style={{ borderRadius: "var(--bb-radius)", overflow: "hidden", boxShadow: "0 20px 50px rgba(15,23,42,.16)" }}>
            <img src={block.image} alt="" className="w-full h-56 object-cover" />
          </div>
          <div>
            <h2 className="font-display font-black text-2xl" style={{ color: "var(--bb-text)" }}>{v(block.title)}</h2>
            <p className="mt-2 text-sm font-medium" style={{ color: "var(--bb-muted)" }}>{v(block.body)}</p>
          </div>
        </section>
      );

    /* -------------------------------------------------------- howItWorks -- */
    case "howItWorks":
      return (
        <section style={{ background: "var(--bb-surface)", borderRadius: "calc(var(--bb-radius) + 4px)", padding: "var(--bb-pad)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
          <h2 className="font-display font-black text-xl text-center" style={{ color: "var(--bb-text)" }}>{v(block.title)} <span style={{ color: "var(--bb-accent)" }}>{v(block.highlight)}</span></h2>
          <div className="grid sm:grid-cols-3 mt-5" style={{ gap: "var(--bb-gap)" }}>
            {(block.steps || []).map((s, i) => (
              <div key={i} className="relative text-center p-5" style={{ background: "var(--bb-canvas)", borderRadius: "var(--bb-radius)" }}>
                <span className="absolute top-3 right-4 font-display font-black text-2xl opacity-20" style={{ color: "var(--bb-text)" }}>{s.n}</span>
                <div className="w-14 h-14 mx-auto rounded-2xl text-white flex items-center justify-center shadow-lg" style={{ background: s.tone === "orange" ? "var(--bb-accent)" : s.tone === "emerald" ? "#10B981" : "var(--bb-primary)" }}>
                  {[WashingMachine, Bike, Package][i % 3] && (() => { const I = [WashingMachine, Bike, Package][i % 3]; return <I className="w-7 h-7" />; })()}
                </div>
                <p className="font-black mt-3" style={{ color: "var(--bb-text)" }}>{v(s.title)}</p>
                <p className="text-xs font-semibold mt-1 leading-relaxed" style={{ color: "var(--bb-muted)" }}>{v(s.text)}</p>
              </div>
            ))}
          </div>
        </section>
      );

    /* ------------------------------------------------------------ offers -- */
    case "offers":
      return (
        <section>
          <h2 className="font-display font-black text-xl mb-3 flex items-center gap-2" style={{ color: "var(--bb-text)" }}>
            <Percent className="w-5 h-5" style={{ color: "var(--bb-accent)" }} /> {v(block.title)}
          </h2>
          <div className="grid sm:grid-cols-3" style={{ gap: "var(--bb-gap)" }}>
            {(block.items || []).map((o, i) => (
              <div key={i} className="relative overflow-hidden text-white p-5" style={{ borderRadius: "var(--bb-radius)", background: o.tone === "violet" ? "linear-gradient(135deg,#7C3AED,#4F46E5)" : o.tone === "blue" ? "linear-gradient(135deg,var(--bb-primary),var(--bb-primary-dark,var(--bb-primary)))" : "linear-gradient(135deg,var(--bb-accent),#F59E0B)" }}>
                <p className="font-display font-black text-lg leading-tight">{v(o.title)}</p>
                <p className="text-xs font-semibold text-white/85 mt-1">{v(o.text)}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 bg-white text-slate-900 text-xs font-black px-3 py-2 rounded-full">{o.code} <Copy className="w-3.5 h-3.5" /></span>
              </div>
            ))}
          </div>
        </section>
      );

    /* ------------------------------------------------------------- trust -- */
    case "trust":
      return (
        <section className="grid grid-cols-2 lg:grid-cols-4 py-5 px-5" style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", gap: "var(--bb-gap)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
          {(block.items || []).map((x, i) => (
            <div key={i} className="flex items-center gap-3 justify-center">
              <span className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "var(--bb-primary-soft)", color: i % 2 ? "var(--bb-accent)" : "var(--bb-primary)" }}>
                <Icon name={x.icon} className="w-6 h-6" />
              </span>
              <div className="leading-tight">
                <p className="font-black text-sm" style={{ color: "var(--bb-text)" }}>{v(x.title)}</p>
                <p className="text-xs font-bold" style={{ color: "var(--bb-muted)" }}>{v(x.text)}</p>
              </div>
            </div>
          ))}
        </section>
      );

    /* ---------------------------------------------------------- partners -- */
    case "partners": {
      const list = (partners || []).slice(0, Number(block.limit) || 4);
      return (
        <section>
          <h2 className="font-display font-black text-xl mb-3" style={{ color: "var(--bb-text)" }}>
            {v(block.title)} <span style={{ color: "var(--bb-primary)" }}>{v(block.highlight)}</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "var(--bb-gap)" }}>
            {list.map((p) => (
              <article key={p.id} className="overflow-hidden" style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
                <div className="relative h-28">
                  <img src={p.img} alt="" className="w-full h-full object-cover" />
                  {block.showOffers && <span className="absolute top-2 left-2 bg-white text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-full">{p.offer}</span>}
                </div>
                <div className="p-3">
                  <p className="font-black text-sm truncate" style={{ color: "var(--bb-text)" }}>{p.name}</p>
                  <p className="text-[11px] font-semibold flex items-center gap-1 truncate" style={{ color: "var(--bb-muted)" }}><MapPin className="w-3 h-3" /> {p.area}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[11px] font-black flex items-center gap-1" style={{ color: "var(--bb-text)" }}><Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {p.rating}</span>
                    <span className="text-xs font-black" style={{ color: "var(--bb-primary)" }}>₹{p.price}/kg</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    /* --------------------------------------------------------------- cta -- */
    case "cta": {
      const bg = block.style === "dark" ? "var(--bb-text)" : block.style === "soft" ? "var(--bb-primary-soft)" : "linear-gradient(120deg, var(--bb-primary), var(--bb-primary-dark, var(--bb-primary)) 60%, var(--bb-accent))";
      const light = block.style !== "soft";
      return (
        <section className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6" style={{ background: bg, borderRadius: "calc(var(--bb-radius) + 4px)" }}>
          <div>
            <p className="font-display font-black text-2xl" style={{ color: light ? "#fff" : "var(--bb-text)" }}>{v(block.title)}</p>
            <p className="text-sm font-semibold mt-1" style={{ color: light ? "rgba(255,255,255,.8)" : "var(--bb-muted)" }}>{v(block.subtitle)}</p>
          </div>
          <button onClick={() => onAction?.(block.buttonTo)} className="font-black text-sm px-6 py-3 rounded-full shrink-0" style={{ background: light ? "#fff" : "var(--bb-primary)", color: light ? "var(--bb-text)" : "#fff" }}>
            {v(block.buttonLabel)}
          </button>
        </section>
      );
    }

    /* ------------------------------------------------------------ banner -- */
    case "banner": {
      const bg = block.tone === "blue" ? "var(--bb-primary)" : block.tone === "orange" ? "var(--bb-accent)" : block.tone === "emerald" ? "#059669" : block.tone === "violet" ? "#7C3AED" : "var(--bb-text)";
      return (
        <div className="flex items-center justify-center gap-2 py-2.5 px-4 text-center" style={{ background: bg, borderRadius: 999, color: "#fff" }}>
          <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="text-[11px] font-black tracking-wide">{v(block.text)}</span>
          {block.linkLabel && <button onClick={() => onAction?.(block.linkTo)} className="text-[11px] font-black underline underline-offset-2">{v(block.linkLabel)}</button>}
        </div>
      );
    }

    /* ------------------------------------------------------------- image -- */
    case "image":
      return (
        <figure>
          <img src={block.src} alt={block.caption || ""} className={`w-full object-cover ${block.height || "h-64"}`} style={{ borderRadius: "var(--bb-radius)" }} />
          {block.caption && <figcaption className="text-center text-xs font-semibold mt-2" style={{ color: "var(--bb-muted)" }}>{v(block.caption)}</figcaption>}
        </figure>
      );

    /* -------------------------------------------------------- newsletter -- */
    case "newsletter":
      return (
        <section className="text-center p-6" style={{ background: "var(--bb-surface)", borderRadius: "calc(var(--bb-radius) + 4px)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
          <Mail className="w-8 h-8 mx-auto" style={{ color: "var(--bb-primary)" }} />
          <p className="font-display font-black text-xl mt-2" style={{ color: "var(--bb-text)" }}>{v(block.title)}</p>
          <p className="text-sm font-semibold mt-1" style={{ color: "var(--bb-muted)" }}>{v(block.subtitle)}</p>
          <div className="mt-4 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <div className="flex-1 rounded-full px-4 py-3 text-left text-sm font-semibold" style={{ background: "var(--bb-canvas)", color: "var(--bb-muted)" }}>{v(block.placeholder)}</div>
            <button className="font-black text-sm px-6 py-3 rounded-full text-white shrink-0" style={{ background: "var(--bb-primary)" }}>{v(block.buttonLabel)}</button>
          </div>
        </section>
      );

    /* --------------------------------------------------------------- faq -- */
    case "faq":
      return <FaqBlock block={block} v={v} />;

    /* ----------------------------------------------------------- divider -- */
    case "divider":
      if (block.style === "space") return <div style={{ height: "var(--bb-section-gap)" }} />;
      return <hr style={{ borderColor: "var(--bb-primary-line)", borderStyle: block.style === "dashed" ? "dashed" : "solid", borderWidth: 1 }} />;

    /* ----------------------------------------------------------- columns -- */
    case "columns":
      return (
        <section className="grid sm:grid-cols-3" style={{ gap: "var(--bb-gap)" }}>
          {(block.items || []).map((c, i) => (
            <div key={i} style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", padding: "var(--bb-pad)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
              <span className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--bb-primary-soft)", color: "var(--bb-primary)" }}>
                <Icon name={c.icon} className="w-5 h-5" />
              </span>
              <p className="font-black text-sm mt-2" style={{ color: "var(--bb-text)" }}>{v(c.title)}</p>
              <p className="text-xs font-semibold mt-1" style={{ color: "var(--bb-muted)" }}>{v(c.text)}</p>
            </div>
          ))}
        </section>
      );

    default:
      return null;
  }
}

function FaqBlock({ block, v }) {
  const [open, setOpen] = useState(0);
  return (
    <section style={{ background: "var(--bb-surface)", borderRadius: "var(--bb-radius)", padding: "var(--bb-pad)", boxShadow: `0 12px 34px var(--bb-primary-soft)` }}>
      <h2 className="font-display font-black text-xl mb-3" style={{ color: "var(--bb-text)" }}>{v(block.title)}</h2>
      <div className="space-y-2">
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ background: "var(--bb-canvas)", borderRadius: "calc(var(--bb-radius) / 1.6)" }}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left">
              <span className="font-black text-sm" style={{ color: "var(--bb-text)" }}>{v(item.q)}</span>
              <ChevronDown className="w-4 h-4 shrink-0 transition-transform" style={{ color: "var(--bb-muted)", transform: open === i ? "rotate(180deg)" : "none" }} />
            </button>
            {open === i && <p className="px-4 pb-3 text-xs font-semibold" style={{ color: "var(--bb-muted)" }}>{v(item.a)}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Renders the whole page from a design document. */
export function PageRenderer({ design, vars, partners, onAction, editor = false }) {
  const blocks = (design.blocks || []).filter((b) => b.enabled !== false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--bb-section-gap)" }}>
      {blocks.map((block) => (
        <div key={block.id} id={anchorId(block)} data-block-anchor={anchorId(block)} style={{ scrollMarginTop: 128 }}>
          <Block block={block} vars={vars} partners={partners} onAction={onAction} />
        </div>
      ))}
      {!blocks.length && !editor && (
        <p className="text-center text-sm font-bold py-10" style={{ color: "var(--bb-muted)" }}>No sections published yet.</p>
      )}
    </div>
  );
}
