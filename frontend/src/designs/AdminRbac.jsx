import { useMemo, useState } from "react";
import { ShieldCheck, Plus, Trash2, Check, Save, Users, Crown, ChevronRight, Lock, Search, UserCog, Mail, Ban, Play } from "lucide-react";
import { Card, Pill, Btn, SectionHead, Field, TextInput, Select, Sheet, StatusPill, EmptyState } from "./AdminUI";
import { CHIP } from "./adminTones";
import { adminActions } from "../services/adminApi";
import { MODULES, ACTIONS, PERMISSION_KEYS, PRESETS, ROLE_TONES } from "../data/adminRbac";

/* =============================================================== ROLES ==== */
export function RolesPanel({ db, notify, currentRole }) {
  const [selectedId, setSelectedId] = useState(db.roles[0]?.id);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", tone: "blue", landing: "overview" });

  const role = db.roles.find((r) => r.id === selectedId) || db.roles[0];

  const counts = useMemo(() => {
    const map = {};
    db.roles.forEach((r) => {
      map[r.id] = db.staff.filter((u) => u.role === r.name).length;
    });
    return map;
  }, [db.roles, db.staff]);

  const granted = (key) => !!role?.permissions?.[key];
  const moduleHas = (moduleId) => ACTIONS.every((a) => granted(`${moduleId}.${a.id}`));
  const moduleSome = (moduleId) => ACTIONS.some((a) => granted(`${moduleId}.${a.id}`));
  const totalGranted = PERMISSION_KEYS.filter((k) => granted(k)).length;

  const create = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return notify("Role name is required");
    const saved = adminActions.saveRole({
      ...form,
      permissions: Object.fromEntries(PERMISSION_KEYS.map((k) => [k, false])),
    });
    setSelectedId(saved.id);
    setCreateOpen(false);
    setForm({ name: "", description: "", tone: "blue", landing: "overview" });
    notify(`Role “${saved.name}” created`);
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionHead
          title="Roles & permissions"
          sub="Define who can see and change what. Everything here is live and editable."
          right={<Btn size="sm" onClick={() => setCreateOpen(true)}><Plus className="w-3.5 h-3.5" /> New role</Btn>}
        />

        <div className="mt-4 grid lg:grid-cols-12 gap-4">
          {/* role rail */}
          <div className="lg:col-span-4 space-y-1.5">
            {db.roles.map((r) => {
              const active = r.id === role?.id;
              const isCurrent = r.name === currentRole;
              return (
                <button
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition ${active ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-white border-slate-200 hover:border-blue-300"}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${active ? "bg-white/15 text-white" : CHIP[r.tone] || CHIP.blue}`}>
                      {r.system ? <Crown className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="block text-xs font-black truncate">{r.name}</span>
                        {isCurrent && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full ${active ? "bg-emerald-400 text-slate-900" : "bg-emerald-100 text-emerald-700"}`}>YOU</span>}
                      </span>
                      <span className={`block text-[10px] font-semibold ${active ? "text-white/60" : "text-slate-500"}`}>
                        {counts[r.id] || 0} member{counts[r.id] === 1 ? "" : "s"} · {Object.values(r.permissions).filter(Boolean).length} grants
                      </span>
                    </span>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${active ? "text-white/70" : "text-slate-300"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* permission matrix */}
          <div className="lg:col-span-8">
            {role && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex flex-wrap items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-black text-base text-slate-900">{role.name}</p>
                      <p className="text-[11px] font-semibold text-slate-500">{role.description || "No description"}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Pill tone={role.tone}>{totalGranted}/{PERMISSION_KEYS.length} permissions</Pill>
                      {role.system && <Pill tone="violet"><Lock className="w-3 h-3" /> system</Pill>}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => { adminActions.applyPreset(role.id, preset.keys); notify(`${preset.label} applied to ${role.name}`); }}
                        className="px-3 py-1.5 rounded-full text-[10px] font-black bg-white border border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-600 transition"
                      >
                        {preset.label}
                      </button>
                    ))}
                    {!role.system && (
                      <button
                        onClick={() => { adminActions.deleteRole(role.id); setSelectedId(db.roles[0]?.id); notify(`Role ${role.name} deleted`); }}
                        className="px-3 py-1.5 rounded-full text-[10px] font-black bg-red-50 border border-red-200 text-red-600"
                      >
                        <Trash2 className="w-3 h-3 inline mr-1" /> Delete role
                      </button>
                    )}
                  </div>
                </div>

                {/* matrix */}
                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="grid grid-cols-[1fr_auto_auto] gap-0 bg-slate-50 border-b border-slate-200 px-3 py-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Module</span>
                    {ACTIONS.map((a) => (
                      <span key={a.id} className="text-[10px] font-black uppercase tracking-wider text-slate-400 w-16 text-center">{a.label}</span>
                    ))}
                  </div>
                  {MODULES.map((m, i) => (
                    <div
                      key={m.id}
                      className={`grid grid-cols-[1fr_auto_auto] gap-0 items-center px-3 py-2 ${i % 2 ? "bg-slate-50/60" : "bg-white"} border-b border-slate-100 last:border-0`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          onClick={() => { adminActions.setModulePermissions(role.id, m.id, !moduleHas(m.id)); }}
                          className={`w-4 h-4 rounded-md border-2 flex items-center justify-center shrink-0 transition ${moduleHas(m.id) ? "bg-blue-600 border-blue-600 text-white" : moduleSome(m.id) ? "bg-blue-100 border-blue-400 text-blue-600" : "border-slate-300 bg-white"}`}
                          aria-label={`Toggle all ${m.label} permissions`}
                        >
                          {moduleHas(m.id) ? <Check className="w-2.5 h-2.5" /> : moduleSome(m.id) ? <span className="w-1.5 h-0.5 bg-blue-600 rounded" /> : null}
                        </button>
                        <span className="text-[11px] font-bold text-slate-800 truncate">{m.label}</span>
                      </div>
                      {ACTIONS.map((a) => {
                        const key = `${m.id}.${a.id}`;
                        const on = granted(key);
                        return (
                          <div key={a.id} className="w-16 flex justify-center">
                            <button
                              onClick={() => { adminActions.setPermission(role.id, key, !on); notify(`${on ? "Revoked" : "Granted"} ${key}`); }}
                              aria-label={`${on ? "Revoke" : "Grant"} ${key}`}
                              aria-pressed={on}
                              className={`w-8 h-5 rounded-full relative transition ${on ? "bg-gradient-to-r from-blue-600 to-sky-500" : "bg-slate-200"}`}
                            >
                              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? "left-[14px]" : "left-0.5"}`} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Field label="Landing panel">
                    <Select
                      value={role.landing}
                      onChange={(e) => { adminActions.saveRole({ ...role, landing: e.target.value }); notify(`${role.name} lands on ${e.target.value}`); }}
                      className="w-48"
                    >
                      {MODULES.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
                    </Select>
                  </Field>
                  <div className="flex-1" />
                  <p className="text-[10px] font-semibold text-slate-400 max-w-xs">
                    Changes save instantly. Members of this role see the new menu the next time the console loads.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      <Sheet open={createOpen} onClose={() => setCreateOpen(false)} title="New role" sub="Starts with no permissions — grant what it needs">
        <form onSubmit={create} className="space-y-4">
          <Field label="Role name"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. City Manager" /></Field>
          <Field label="Description"><TextInput value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What is this person responsible for?" /></Field>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Colour">
              <Select value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}>
                {ROLE_TONES.map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
            </Field>
            <Field label="Landing panel">
              <Select value={form.landing} onChange={(e) => setForm({ ...form, landing: e.target.value })}>
                {MODULES.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </Select>
            </Field>
          </div>
          <Btn type="submit" className="w-full"><ShieldCheck className="w-4 h-4" /> Create role</Btn>
        </form>
      </Sheet>
    </div>
  );
}

/* =============================================================== STAFF ==== */
export function StaffPanel({ db, notify }) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: db.roles[1]?.name || "Support Agent", note: "" });

  const rows = db.staff.filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q.toLowerCase()));

  const invite = (e) => {
    e.preventDefault();
    if (!form.email.includes("@")) return notify("Enter a valid email address");
    adminActions.inviteStaff(form);
    setInviteOpen(false);
    notify(`Invite sent to ${form.email}`);
    setForm({ name: "", email: "", phone: "", role: db.roles[1]?.name || "Support Agent", note: "" });
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionHead
          title="Admin users"
          sub="Invite teammates and assign them a role. Permissions come from the role."
          right={<Btn size="sm" onClick={() => setInviteOpen(true)}><Plus className="w-3.5 h-3.5" /> Invite admin</Btn>}
        />
        <div className="flex items-center gap-2 mt-4 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search admins by name, email or role…" className="w-full bg-transparent outline-none text-sm font-semibold placeholder:text-slate-400" />
        </div>

        <div className="mt-4 space-y-2">
          {rows.map((u) => {
            const role = db.roles.find((r) => r.name === u.role);
            return (
              <div key={u.id} className="flex flex-wrap items-center gap-3 p-3 rounded-2xl border border-slate-100 hover:border-blue-200 transition">
                <img src={u.img} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="font-black text-sm text-slate-900 truncate">{u.name}</p>
                    <Pill tone={role?.tone || "slate"}>{u.role}</Pill>
                    <StatusPill status={u.status === "invited" ? "pending" : u.status} />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500 truncate">{u.email} · {u.phone}</p>
                  <p className="text-[10px] font-bold text-slate-400">Added {u.added} · last active {u.lastActive}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Btn size="sm" variant="ghost" onClick={() => setEditing(u)}><UserCog className="w-3 h-3" /> Edit</Btn>
                  <Btn size="sm" variant={u.status === "disabled" ? "success" : "danger"} onClick={() => { adminActions.toggleStaffStatus(u.id); notify(`${u.name} ${u.status === "disabled" ? "re-activated" : "disabled"}`); }}>
                    {u.status === "disabled" ? <Play className="w-3 h-3" /> : <Ban className="w-3 h-3" />}
                  </Btn>
                  <Btn size="sm" variant="ghost" onClick={() => { adminActions.removeStaff(u.id); notify(`${u.name} removed`); }} aria-label={`Remove ${u.name}`}><Trash2 className="w-3 h-3 text-red-500" /></Btn>
                </div>
              </div>
            );
          })}
          {rows.length === 0 && <EmptyState title="No admins found" icon={Users} />}
        </div>
      </Card>

      <Sheet open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite admin" sub="They receive an email to set a password">
        <form onSubmit={invite} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Full name"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Arjun Mishra" /></Field>
            <Field label="Email"><TextInput required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@bbll.in" /></Field>
            <Field label="Phone"><TextInput value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="98610 00000" /></Field>
            <Field label="Role">
              <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {db.roles.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Internal note"><TextInput value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional" /></Field>
          <Btn type="submit" className="w-full"><Mail className="w-4 h-4" /> Send invite</Btn>
        </form>
      </Sheet>

      <Sheet open={!!editing} onClose={() => setEditing(null)} title={editing?.name || ""} sub={editing?.email}>
        {editing && (
          <div className="space-y-4">
            <Field label="Role">
              <Select value={editing.role} onChange={(e) => setEditing({ ...editing, role: e.target.value })}>
                {db.roles.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
              </Select>
            </Field>
            <Field label="Internal note"><TextInput value={editing.note || ""} onChange={(e) => setEditing({ ...editing, note: e.target.value })} /></Field>
            <Field label="Status">
              <Select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                <option value="active">Active</option>
                <option value="invited">Invited</option>
                <option value="disabled">Disabled</option>
              </Select>
            </Field>
            <Btn className="w-full" onClick={() => { adminActions.updateStaff(editing.id, { role: editing.role, note: editing.note, status: editing.status }); notify(`${editing.name} updated`); setEditing(null); }}>
              <Save className="w-4 h-4" /> Save changes
            </Btn>
          </div>
        )}
      </Sheet>
    </div>
  );
}
