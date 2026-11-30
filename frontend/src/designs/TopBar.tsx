import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Search, Bell, ChevronDown, Check, ArrowRight, Sparkles, Menu, X,
} from "lucide-react";

export type NavItem = { id: string; label: string };

type Props = {
  nav: NavItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  location?: string;
  locations?: string[];
  onLocationChange?: (city: string) => void;
  search?: string;
  onSearchChange?: (value: string) => void;
  notifications?: { title: string; sub: string; icon?: any; tone?: string }[];
  userName?: string;
  avatar?: string;
  ctaLabel?: string;
  onCta?: () => void;
  showBell?: boolean;
  showLocation?: boolean;
  announcement?: { enabled?: boolean; text?: string; tone?: string; linkLabel?: string; linkTo?: string } | null;
  onAnnouncementAction?: (target: string) => void;
  notificationCount?: number;
};

const ANNOUNCE_TONES: Record<string, string> = {
  dark: "bg-slate-900 text-white",
  blue: "bg-blue-600 text-white",
  orange: "bg-orange-500 text-white",
  emerald: "bg-emerald-500 text-white",
  violet: "bg-violet-600 text-white",
};

/**
 * Shared floating pill top bar used by the customer home page.
 * - The logo sits on a solid white plate with a visible border so it never
 *   washes out against the page or the frosted glass while scrolling.
 * - The pill becomes more opaque and lifts slightly once the page is scrolled.
 * - The active nav item follows whichever section is in view (scroll spy).
 */
export default function TopBar({
  nav,
  activeId,
  onNavigate,
  location = "Bhubaneswar",
  locations = ["Bhubaneswar", "Cuttack", "Puri", "Rourkela"],
  onLocationChange,
  search = "",
  onSearchChange,
  notifications = [],
  userName = "Guest",
  avatar = "/images/avatar-sample.webp",
  ctaLabel = "Book Now",
  onCta,
  showBell = true,
  showLocation = true,
  announcement,
  onAnnouncementAction,
  notificationCount = 0,
}: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);

  /* scroll state + reading progress */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close popovers on outside click / escape */
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!shellRef.current?.contains(e.target as Node)) {
        setLocOpen(false);
        setNotifOpen(false);
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setLocOpen(false); setNotifOpen(false); setMobileOpen(false); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);

  const navigate = (id: string) => { onNavigate(id); setMobileOpen(false); };

  return (
    <header className="fixed top-2 sm:top-3 inset-x-2 sm:inset-x-4 z-50 max-w-7xl mx-auto" ref={shellRef}>
      <div
        className={`topbar relative rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-white/95 border-white shadow-[0_14px_44px_rgba(15,23,42,0.16)]"
            : "bg-white/80 border-white/70 shadow-[0_10px_40px_rgba(37,99,235,0.15)] backdrop-blur-xl"
        } px-2 sm:px-3`}
        style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
      >
        {/* reading progress line */}
        <span
          className="absolute left-6 right-6 -bottom-px h-[2px] rounded-full origin-left transition-opacity"
          style={{ background: "linear-gradient(90deg,#2563EB,#38BDF8,#F97316)", transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
          aria-hidden="true"
        />

        <div className={`flex items-center justify-between gap-2 ${scrolled ? "py-1.5" : "py-2.5"} transition-all`}>
          {/* ---------- logo on a solid plate (always readable) ---------- */}
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2 shrink-0 group rounded-full p-1 -m-1 hover:bg-slate-50 transition"
            aria-label="BB LaundryLink — go to top"
          >
            <span className="flex items-center justify-center bg-white rounded-full border border-slate-200/90 shadow-[0_2px_10px_rgba(15,23,42,0.08)] px-2.5 py-1">
              <img
                src="/images/logo.webp"
                alt="BB LaundryLink"
                className={`transition-all duration-300 object-contain ${scrolled ? "h-7 sm:h-8" : "h-8 sm:h-9"}`}
                style={{ width: "auto", maxWidth: 150 }}
              />
            </span>
          </button>

          {/* ---------- section nav ---------- */}
          <nav aria-label="Page sections" className="hidden lg:flex items-center gap-0.5 bg-slate-100/80 rounded-full p-1 border border-slate-200/70">
            {nav.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  aria-current={active ? "true" : undefined}
                  className={`relative px-3.5 py-2 rounded-full text-[12.5px] font-bold whitespace-nowrap transition-colors ${active ? "text-white" : "text-slate-600 hover:text-slate-900"}`}
                >
                  {active && (
                    <motion.span
                      layoutId="topbar-active"
                      className="absolute inset-0 rounded-full bg-slate-900 shadow"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* ---------- right actions ---------- */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* search (desktop) */}
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-full pl-3 pr-1 py-1.5 w-52 2xl:w-64 focus-within:border-blue-400 focus-within:bg-white transition">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                value={search}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Search laundry…"
                aria-label="Search laundry services"
                className="w-full bg-transparent outline-none text-xs font-semibold placeholder:text-slate-400"
              />
            </div>

            {showLocation && (
              <div className="relative hidden md:block">
                <button
                  onClick={() => { setLocOpen((v) => !v); setNotifOpen(false); }}
                  aria-expanded={locOpen}
                  className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-full pl-2.5 pr-2 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 transition"
                >
                  <MapPin className="w-3.5 h-3.5" style={{ color: "#2563EB" }} />
                  <span className="max-w-[86px] truncate">{location}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${locOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {locOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="absolute right-0 top-11 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 p-1.5 z-50"
                    >
                      {locations.map((c) => (
                        <button
                          key={c}
                          onClick={() => { onLocationChange?.(c); setLocOpen(false); }}
                          className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-50 flex justify-between items-center"
                        >
                          {c} {location === c && <Check className="w-4 h-4" style={{ color: "#2563EB" }} />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {showBell && (
              <div className="relative">
                <button
                  onClick={() => { setNotifOpen((v) => !v); setLocOpen(false); }}
                  aria-label="Notifications"
                  aria-expanded={notifOpen}
                  className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-blue-300 transition"
                >
                  <Bell className="w-[18px] h-[18px] text-slate-700" />
                  {notificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
                      {notificationCount}
                    </span>
                  )}
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="absolute right-0 top-12 w-80 max-w-[88vw] bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 z-50"
                    >
                      <p className="font-display font-bold text-sm px-2 py-1.5">Notifications</p>
                      {notifications.length === 0 && <p className="text-xs font-semibold text-slate-400 px-2 pb-2">Nothing new right now.</p>}
                      {notifications.map((n, i) => (
                        <div key={i} className="flex gap-2.5 p-2.5 rounded-2xl hover:bg-slate-50">
                          <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                            {n.icon ? <n.icon className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-black text-slate-900">{n.title}</span>
                            <span className="block text-[11px] font-semibold text-slate-500 truncate">{n.sub}</span>
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="hidden sm:flex items-center gap-1.5 bg-slate-900 text-white rounded-full pl-1 pr-2.5 py-1">
              <img src={avatar} alt="" className="w-7 h-7 rounded-full object-cover border-2 border-white/30" />
              <span className="text-[11px] font-bold max-w-[74px] truncate">{userName}</span>
            </div>

            <button
              onClick={() => (onCta ? onCta() : navigate("partners"))}
              className="hidden sm:flex items-center gap-1.5 text-white text-xs font-black px-3.5 py-2.5 rounded-full shadow-lg shadow-blue-500/25 hover:scale-[1.03] transition"
              style={{ background: "linear-gradient(90deg,#2563EB,#0EA5E9)" }}
            >
              {ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* mobile menu */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-2 border-t border-slate-100 mt-1 space-y-1">
                {nav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-bold ${item.id === activeId ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-50"}`}
                  >
                    {item.label}
                    {item.id === activeId && <Check className="w-4 h-4" />}
                  </button>
                ))}
                <button
                  onClick={() => navigate("partners")}
                  className="w-full text-white text-sm font-black py-2.5 rounded-2xl mt-1"
                  style={{ background: "linear-gradient(90deg,#2563EB,#0EA5E9)" }}
                >
                  {ctaLabel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* announcement bar */}
      {announcement?.enabled && announcement.text && (
        <div className="flex justify-center mt-1.5">
          <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full tracking-wide shadow ${ANNOUNCE_TONES[announcement.tone || "dark"] || ANNOUNCE_TONES.dark}`}>
            <Sparkles className="w-3 h-3 text-amber-300" />
            {announcement.text}
            {announcement.linkLabel && (
              <button onClick={() => onAnnouncementAction?.(announcement.linkTo || "offers")} className="underline underline-offset-2 ml-1">
                {announcement.linkLabel}
              </button>
            )}
          </span>
        </div>
      )}
    </header>
  );
}
