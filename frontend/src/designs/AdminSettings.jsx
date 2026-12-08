import { useMemo, useState } from "react";
import { Building2, IndianRupee, Clock, Mail, ShieldCheck, Star, Truck, Bell, Palette, Users2, KeyRound, Save, RefreshCw, Download, AlertCircle, ChevronRight, Lock, Percent, Wallet, FileText, Activity, Zap, Crown, Smartphone, MessageSquare, CalendarDays, Receipt, BadgeCheck, Database } from "lucide-react";
import { Card, Pill, Btn, SectionHead, Field, TextInput, Select, Toggle } from "./AdminUI";
import { CHIP } from "./adminTones";
import { adminActions } from "../services/adminApi";
import { PERMISSION_KEYS } from "../data/adminRbac";

/* --------------------------------------------------------------- sidebar */
const GROUPS = [
  {
    id: "business", label: "Business", icon: Building2,
    hint: "City, commission and fees",
    sections: [
      { id: "profile", label: "Platform identity", icon: Building2, desc: "Name, city and support channels" },
      { id: "pricing", label: "Commission & fees", icon: IndianRupee, desc: "What the platform earns" },
      { id: "hours", label: "Operating hours", icon: Clock, desc: "Slots, cut-offs and holidays" },
    ],
  },
  {
    id: "access", label: "Access & safety", icon: ShieldCheck,
    hint: "Who can do what",
    sections: [
      { id: "permissions", label: "Permission defaults", icon: KeyRound, desc: "Baseline rights for every role" },
      { id: "guards", label: "Security guards", icon: Lock, desc: "Session, refund and approval limits" },
    ],
  },
  {
    id: "ops", label: "Operations", icon: Truck,
    hint: "Day-to-day behaviour",
    sections: [
      { id: "orders", label: "Order rules", icon: Receipt, desc: "Cancellation, refunds, auto-assign" },
      { id: "partners", label: "Partner onboarding", icon: Star, desc: "Verification and payouts" },
    ],
  },
  {
    id: "comms", label: "Notifications", icon: Bell,
    hint: "What customers hear",
    sections: [
      { id: "channels", label: "Channels", icon: MessageSquare, desc: "SMS, WhatsApp, push, email" },
    ],
  },
  {
    id: "data", label: "Data", icon: Database,
    hint: "Export and reset",
    sections: [
      { id: "data", label: "Data tools", icon: Database, desc: "Export, seed and reset" },
    ],
  },
];

const ALL_SECTIONS = GROUPS.flatMap((g) => g.sections.map((s) => ({ ...s, group: g.label })));

/* ---------------------------------------------------------------- helpers */
function Row({ title, hint, children, tone = "slate", icon: Icon }) {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
      {Icon && (
        <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${CHIP[tone] || CHIP.slate}`}>
          <Icon className="w-4 h-4" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-black text-xs text-slate-900">{title}</p>
        {hint && <p className="text-[11px] font-semibold text-slate-500 leading-snug">{hint}</p>}
      </div>
      <div className="shrink-0 flex items-center gap-2">{children}</div>
    </div>
  );
}

function NumberInput({ value, onChange, prefix, suffix, min = 0, max = 100000 }) {
  return (
    <div className="flex items-center bg-white border border-slate-200 rounded-full overflow-hidden">
      {prefix && <span className="pl-3 text-xs font-black text-slate-400">{prefix}</span>}
      <input
        type="number" min={min} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-20 bg-transparent px-2 py-2 text-sm font-black text-slate-800 outline-none"
      />
      {suffix && <span className="pr-3 text-xs font-black text-slate-400">{suffix}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ panel */
export function SettingsPanel({ db, notify, currentRole, go }) {
  const [active, setActive] = useState("profile");
  const [form, setForm] = useState(db.settings);
  const [mobileNav, setMobileNav] = useState(false);

  const dirty = JSON.stringify(form) !== JSON.stringify(db.settings);
  const save = (patch) => {
    const next = { ...form, ...patch };
    setForm(next);
    adminActions.saveSettings(patch);
    notify("Saved");
  };
  const patch = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const saveAll = () => { adminActions.saveSettings(form); notify("Settings saved"); };


  const section = ALL_SECTIONS.find((s) => s.id === active) || ALL_SECTIONS[0];

  /* roles summary for the permissions section */
  const roleSummary = useMemo(
    () => db.roles.map((r) => {
      const granted = Object.values(r.permissions).filter(Boolean).length;
      return { id: r.id, name: r.name, tone: r.tone, granted, total: PERMISSION_KEYS.length, system: r.system, members: db.staff.filter((u) => u.role === r.name).length };
    }),
    [db.roles, db.staff],
  );

  return (
    <div className="space-y-4">
      {/* hero header */}
      <Card className="relative overflow-hidden" pad="p-5 sm:p-6">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-sky-100 blur-2xl" />
        <div className="relative flex flex-wrap items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Pill tone="blue"><ShieldCheck className="w-3 h-3" /> Control centre</Pill>
              <Pill tone={dirty ? "amber" : "emerald"}>{dirty ? "unsaved changes" : "all saved"}</Pill>
              <Pill tone="violet"><Crown className="w-3 h-3" /> {currentRole}</Pill>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl leading-tight text-slate-900">
              Platform <span className="text-gradient-blue">settings</span>
            </h1>
            <p className="text-xs font-semibold text-slate-500 mt-1 max-w-xl">
              Everything about how BB LaundryLink runs — pricing, access, orders, notifications and data —
              grouped so you always know where a change will land.
            </p>
          </div>
          <div className="flex gap-2">
            {dirty && <Btn size="sm" variant="ghost" onClick={() => setForm(db.settings)}><RefreshCw className="w-3.5 h-3.5" /> Discard</Btn>}
            <Btn size="sm" onClick={saveAll} disabled={!dirty}><Save className="w-3.5 h-3.5" /> Save all</Btn>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-12 gap-4">
        {/* rail */}
        <div className="lg:col-span-4 xl:col-span-3">
          <Card pad="p-2.5" className="lg:sticky lg:top-4">
            <button onClick={() => setMobileNav((v) => !v)} className="lg:hidden w-full flex items-center justify-between p-2.5 rounded-2xl bg-slate-900 text-white">
              <span className="flex items-center gap-2 text-xs font-black"><section.icon className="w-4 h-4" /> {section.label}</span>
              <ChevronRight className={`w-4 h-4 transition-transform ${mobileNav ? "rotate-90" : ""}`} />
            </button>
            <div className={`${mobileNav ? "block" : "hidden"} lg:block mt-2 lg:mt-0 space-y-3`}>
              {GROUPS.map((group) => (
                <div key={group.id}>
                  <div className="flex items-center gap-1.5 px-2 py-1">
                    <group.icon className="w-3 h-3 text-slate-400" />
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">{group.label}</p>
                  </div>
                  <div className="space-y-0.5">
                    {group.sections.map((s) => {
                      const on = active === s.id;
                      return (
                        <button
                          key={s.id}
                          onClick={() => { setActive(s.id); setMobileNav(false); }}
                          className={`w-full flex items-center gap-2 p-2 rounded-xl text-left transition ${on ? "bg-slate-900 text-white" : "hover:bg-slate-50"}`}
                        >
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${on ? "bg-white/15 text-white" : CHIP.blue}`}>
                            <s.icon className="w-3 h-3" />
                          </span>
                          <span className={`text-[11px] font-black truncate ${on ? "text-white" : "text-slate-700"}`}>{s.label}</span>
                          {on && <ChevronRight className="w-3 h-3 ml-auto text-white/70" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* content */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          <Card>
            <SectionHead title={section.label} sub={section.desc} right={<Pill tone="blue">{section.group}</Pill>} />

            <div className="mt-4 space-y-2.5">
              {/* -------------------------------------------------- profile */}
              {active === "profile" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="Platform name"><TextInput value={form.platformName} onChange={(e) => patch("platformName", e.target.value)} /></Field>
                    <Field label="Primary city"><TextInput value={form.city} onChange={(e) => patch("city", e.target.value)} /></Field>
                    <Field label="Support phone"><TextInput value={form.supportPhone} onChange={(e) => patch("supportPhone", e.target.value)} /></Field>
                    <Field label="Support email"><TextInput value={form.supportEmail} onChange={(e) => patch("supportEmail", e.target.value)} /></Field>
                  </div>
                  <Row title="Brand & copy" hint="Headline, colours and section order live in the page builder." icon={Palette} tone="violet">
                    <Btn size="sm" variant="soft" onClick={() => go?.("cms")}>Open builder <ChevronRight className="w-3 h-3" /></Btn>
                  </Row>
                  <Row title="Roles & admin users" hint={`${db.roles.length} roles · ${db.staff.length} admins`} icon={Users2} tone="emerald">
                    <Btn size="sm" variant="soft" onClick={() => go?.("roles")}>Manage <ChevronRight className="w-3 h-3" /></Btn>
                  </Row>
                </>
              )}

              {/* -------------------------------------------------- pricing */}
              {active === "pricing" && (
                <>
                  <Row title="Default commission" hint="Applied to every new partner unless overridden." icon={Percent} tone="emerald">
                    <NumberInput value={form.commission} onChange={(v) => patch("commission", v)} suffix="%" max={40} />
                  </Row>
                  <Row title="Pickup fee" hint="Charged on orders below the free-pickup threshold." icon={Truck} tone="orange">
                    <NumberInput value={form.pickupFee} onChange={(v) => patch("pickupFee", v)} prefix="₹" />
                  </Row>
                  <Row title="Free pickup above" hint="Orders over this amount get free pickup and delivery." icon={Zap} tone="blue">
                    <NumberInput value={form.freePickupAbove} onChange={(v) => patch("freePickupAbove", v)} prefix="₹" />
                  </Row>
                  <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100">
                    <p className="text-[10px] font-black uppercase tracking-wider text-blue-700 mb-1">Live preview</p>
                    <p className="text-[11px] font-semibold text-blue-900">
                      On a ₹500 order the platform keeps <b>₹{Math.round((500 * form.commission) / 100)}</b> and the partner receives{" "}
                      <b>₹{500 - Math.round((500 * form.commission) / 100)}</b>
                      {form.pickupFee > 0 && form.freePickupAbove > 500 ? ` plus a ₹${form.pickupFee} pickup fee` : " with free pickup"}.
                    </p>
                  </div>
                  <Row title="Service pricing" hint="Per-service rates and availability." icon={IndianRupee} tone="violet">
                    <Btn size="sm" variant="soft" onClick={() => go?.("services")}>Edit prices <ChevronRight className="w-3 h-3" /></Btn>
                  </Row>
                </>
              )}

              {/* ---------------------------------------------------- hours */}
              {active === "hours" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="First pickup slot"><TextInput value="8:00 AM" onChange={() => {}} /></Field>
                    <Field label="Last pickup slot"><TextInput value="8:00 PM" onChange={() => {}} /></Field>
                    <Field label="Same-day cut-off"><TextInput value="4:00 PM" onChange={() => {}} /></Field>
                    <Field label="Cancellation window (mins)"><TextInput type="number" value={form.cancelWindow} onChange={(e) => patch("cancelWindow", Number(e.target.value))} /></Field>
                  </div>
                  <Row title="Sunday operations" hint="Allow pickups and deliveries on Sundays." icon={CalendarDays} tone="blue">
                    <Toggle checked label="Sunday operations" onChange={() => notify("Sunday operations toggled")} />
                  </Row>
                  <Row title="Holiday list" hint="Pickups pause automatically on these dates." icon={FileText} tone="amber">
                    <Btn size="sm" variant="ghost" onClick={() => notify("Holiday calendar is a sample")}>View</Btn>
                  </Row>
                </>
              )}

              {/* ---------------------------------------------- permissions */}
              {active === "permissions" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-violet-50 border border-violet-100">
                    <p className="text-[11px] font-black text-violet-900 flex items-center gap-1.5"><KeyRound className="w-3.5 h-3.5" /> Permissions live in Access → Roles</p>
                    <p className="text-[11px] font-semibold text-violet-700 mt-1">
                      This page controls defaults only. Actual grants are edited per role, and the admin menu
                      is filtered by them in real time.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 overflow-hidden">
                    <div className="grid grid-cols-[1fr_auto_auto_auto] bg-slate-50 px-3 py-2">
                      <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Role</span>
                      <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 w-16 text-center">Rights</span>
                      <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 w-14 text-center">Users</span>
                      <span className="w-14" />
                    </div>
                    {roleSummary.map((r) => (
                      <div key={r.id} className="grid grid-cols-[1fr_auto_auto_auto] items-center px-3 py-2 border-t border-slate-100">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${CHIP[r.tone]}`}>
                            {r.system ? <Crown className="w-2.5 h-2.5" /> : <ShieldCheck className="w-2.5 h-2.5" />}
                          </span>
                          <span className="text-[11px] font-black text-slate-800 truncate">{r.name}</span>
                        </div>
                        <span className="w-16 text-center text-[10px] font-black text-slate-500">{r.granted}/{r.total}</span>
                        <span className="w-14 text-center text-[10px] font-black text-slate-500">{r.members}</span>
                        <div className="w-14 flex justify-end">
                          <button onClick={() => go?.("roles")} className="text-[10px] font-black text-blue-600">Edit</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {[
                    { key: "autoApprovePartners", t: "Auto-approve new partners", d: "Skips manual review — not recommended", tone: "red", icon: AlertCircle },
                    { key: "requireTwoFactor", t: "Force 2FA for admins", d: "Every admin must use an authenticator app", tone: "emerald", icon: ShieldCheck, fallback: true },
                    { key: "auditLog", t: "Keep an audit log", d: "Record every admin change in the activity feed", tone: "blue", icon: Activity, fallback: true },
                  ].map(({ key, t, d, tone, icon, fallback }) => (
                    <Row key={key} title={t} hint={d} tone={tone} icon={icon}>
                      <Toggle
                        checked={form[key] ?? fallback ?? false}
                        label={t}
                        onChange={(v) => save({ [key]: v })}
                      />
                    </Row>
                  ))}
                </>
              )}

              {/* --------------------------------------------------- guards */}
              {active === "guards" && (
                <>
                  <Row title="Refund approval limit" hint="Refunds above this need a second admin." icon={Wallet} tone="red">
                    <NumberInput value={2000} onChange={() => notify("Limit is a sample")} prefix="₹" />
                  </Row>
                  <Row title="Payout release limit" hint="Payouts over this amount require Super Admin sign-off." icon={IndianRupee} tone="orange">
                    <NumberInput value={25000} onChange={() => notify("Limit is a sample")} prefix="₹" />
                  </Row>
                  <Row title="Session timeout" hint="Idle admins are signed out after this period." icon={Clock} tone="blue">
                    <Select value="60" onChange={() => {}} className="!w-28 !py-1.5 !text-xs">
                      <option value="30">30 min</option>
                      <option value="60">60 min</option>
                      <option value="120">2 hours</option>
                    </Select>
                  </Row>
                  <Row title="Block copy-paste of customer data" hint="Prevents mass export of phone numbers." icon={Lock} tone="violet">
                    <Toggle checked onChange={() => notify("Guard toggled")} label="Block copy paste" />
                  </Row>
                </>
              )}

              {/* --------------------------------------------------- orders */}
              {active === "orders" && (
                <>
                  <Row title="Auto-assign nearest partner" hint="Send new bookings to the closest active partner." icon={Zap} tone="blue">
                    <Toggle checked onChange={() => notify("Auto-assign toggled")} label="Auto assign" />
                  </Row>
                  <Row title="Cancellation window" hint="Customers can self-cancel inside this many minutes." icon={Clock} tone="orange">
                    <NumberInput value={form.cancelWindow} onChange={(v) => save({ cancelWindow: v })} suffix="min" max={120} />
                  </Row>
                  <Row title="Auto-cancel failed pickups" hint="Cancel after 3 failed pickup attempts." icon={AlertCircle} tone="red">
                    <Toggle checked onChange={() => notify("Auto-cancel toggled")} label="Auto cancel" />
                  </Row>
                  <Row title="Repeat order reminders" hint="Nudge customers 14 days after delivery." icon={CalendarDays} tone="emerald">
                    <Toggle checked={false} onChange={() => notify("Reminder toggled")} label="Repeat reminders" />
                  </Row>
                </>
              )}

              {/* ------------------------------------------------- partners */}
              {active === "partners" && (
                <>
                  <Row title="Document verification" hint="Require GST and shop licence before going live." icon={BadgeCheck} tone="emerald">
                    <Toggle checked onChange={() => notify("Verification toggled")} label="Document verification" />
                  </Row>
                  <Row title="Payout cycle" hint="When partners get paid." icon={Wallet} tone="violet">
                    <Select value="weekly" onChange={() => {}} className="!w-32 !py-1.5 !text-xs">
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Bi-weekly</option>
                    </Select>
                  </Row>
                  <Row title="Minimum rating to stay listed" hint="Partners below this are paused automatically." icon={Star} tone="amber">
                    <NumberInput value={4} onChange={() => notify("Rating threshold is a sample")} suffix="★" max={5} />
                  </Row>
                </>
              )}

              {/* ------------------------------------------------- channels */}
              {active === "channels" && (
                <>
                  {[
                    { key: "sendOrderSms", t: "Order status SMS", d: "Send an SMS at every pipeline change", icon: Smartphone, tone: "blue" },
                    { key: "sendOfferPush", t: "Offer push notifications", d: "Notify customers when a coupon goes live", icon: Bell, tone: "orange" },
                    { key: "sendWhatsapp", t: "WhatsApp updates", d: "Delivery updates over WhatsApp", icon: MessageSquare, tone: "emerald", fallback: true },
                    { key: "sendEmail", t: "Email receipts", d: "Send a receipt after every delivered order", icon: Mail, tone: "violet", fallback: false },
                  ].map(({ key, t, d, icon, tone, fallback }) => (
                    <Row key={key} title={t} hint={d} icon={icon} tone={tone}>
                      <Toggle checked={form[key] ?? fallback ?? false} label={t} onChange={(v) => save({ [key]: v })} />
                    </Row>
                  ))}
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <Field label="SMS sender ID"><TextInput value="BBLLND" onChange={() => {}} /></Field>
                    <Field label="WhatsApp number"><TextInput value="+91 98610 00000" onChange={() => {}} /></Field>
                  </div>
                </>
              )}

              {/* ----------------------------------------------------- data */}
              {active === "data" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                    <p className="text-[11px] font-black text-amber-900 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> Demo data</p>
                    <p className="text-[11px] font-semibold text-amber-700 mt-1">
                      This console runs on seeded sample data stored in this browser. Reset restores the original seed.
                    </p>
                  </div>
                  <Row title="Export everything" hint="Orders, partners, customers and settlements as CSV." icon={Download} tone="blue">
                    <Btn size="sm" variant="soft" onClick={() => {
                      const rows = db.orders.map(({ id, customer, partner, service, amount, status, payment }) => ({ id, customer, partner, service, amount, status, payment }));
                      const csv = [Object.keys(rows[0]).join(","), ...rows.map((r) => Object.values(r).map((v) => `"${v}"`).join(","))].join("\n");
                      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
                      const a = document.createElement("a"); a.href = url; a.download = "bbll-orders.csv"; a.click();
                      URL.revokeObjectURL(url);
                      notify("Orders exported");
                    }}>Download</Btn>
                  </Row>
                  <Row title="Reset demo data" hint="Restores orders, partners, customers, roles and content." icon={RefreshCw} tone="red">
                    <Btn size="sm" variant="danger" onClick={() => { adminActions.resetDemoData(); notify("Demo data reset"); }}>Reset</Btn>
                  </Row>
                  <Row title="Storage used" hint={`${(JSON.stringify(db).length / 1024).toFixed(1)} KB in this browser`} icon={Database} tone="slate">
                    <Pill tone="slate">local</Pill>
                  </Row>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-slate-100">
              <Btn onClick={saveAll} disabled={!dirty}><Save className="w-4 h-4" /> Save changes</Btn>
              <Btn variant="ghost" onClick={() => setForm(db.settings)} disabled={!dirty}><RefreshCw className="w-4 h-4" /> Discard</Btn>
              <p className="text-[10px] font-semibold text-slate-400 ml-auto">Changes apply immediately across the console.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
