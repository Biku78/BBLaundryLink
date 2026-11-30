import { useMemo, useState } from "react";
import { Megaphone, Sparkles, Activity, Layers, Percent, ShieldCheck, Type, Palette, Globe, ChevronRight, Plus, Trash2, Save, RefreshCw, Eye, Copy, ArrowUp, ArrowDown, X, Check, Smartphone, Monitor, AlertCircle } from "lucide-react";
import { Card, Pill, Btn, SectionHead, Field, TextInput, Select, Toggle, Sheet } from "./AdminUI";
import { CHIP } from "./adminTones";
import { adminActions } from "../services/adminApi";
import { CMS_SCHEMA, TONE_OPTIONS, ICON_OPTIONS, getPath, setPath } from "../data/homeContent";

const SECTION_ICONS = {
  megaphone: Megaphone, sparkles: Sparkles, activity: Activity, layers: Layers,
  percent: Percent, shieldCheck: ShieldCheck, type: Type, palette: Palette, globe: Globe,
};

/* -------------------------------------------------------------- field types */
function TextField({ value, onChange, multiline, placeholder }) {
  return multiline ? (
    <textarea
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      placeholder={placeholder}
      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-blue-400 focus:bg-white transition resize-y"
    />
  ) : (
    <TextInput value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
  );
}

function ListEditor({ items = [], template, itemLabel = "title", onChange }) {
  const update = (index, key, value) => {
    const next = items.map((item, i) => (i === index ? { ...item, [key]: value } : item));
    onChange(next);
  };
  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };
  const add = () => onChange([...(items || []), { ...template }]);
  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  return (
    <div className="space-y-2">
      {(items || []).map((item, index) => (
        <div key={index} className="rounded-2xl border border-slate-200 bg-white p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-black flex items-center justify-center shrink-0">{index + 1}</span>
            <p className="text-[11px] font-black text-slate-700 truncate flex-1">{item[itemLabel] || "(untitled)"}</p>
            <button onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up" className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5" /></button>
            <button onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Move down" className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5" /></button>
            <button onClick={() => remove(index)} aria-label="Remove item" className="w-7 h-7 rounded-full bg-red-50 text-red-500 flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {Object.keys(template).map((key) => (
              <div key={key} className={key === "text" ? "sm:col-span-2" : ""}>
                <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">{key}</span>
                {key === "tone" ? (
                  <Select value={item[key] || ""} onChange={(e) => update(index, key, e.target.value)} className="mt-1">
                    {TONE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </Select>
                ) : key === "icon" ? (
                  <Select value={item[key] || ""} onChange={(e) => update(index, key, e.target.value)} className="mt-1">
                    {ICON_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </Select>
                ) : (
                  <TextInput value={item[key] ?? ""} onChange={(e) => update(index, key, e.target.value)} className="mt-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <Btn size="sm" variant="soft" onClick={add}><Plus className="w-3.5 h-3.5" /> Add item</Btn>
    </div>
  );
}

function SchemaField({ field, content, onChange }) {
  const value = getPath(content, field.path);
  if (field.type === "toggle") {
    return (
      <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
        <div>
          <p className="text-xs font-black text-slate-800">{field.label}</p>
          {field.hint && <p className="text-[10px] font-semibold text-slate-500">{field.hint}</p>}
        </div>
        <Toggle checked={!!value} label={field.label} onChange={(v) => onChange(field.path, v)} />
      </div>
    );
  }
  return (
    <Field label={field.label} hint={field.hint}>
      {field.type === "textarea" ? (
        <TextField multiline value={value} onChange={(v) => onChange(field.path, v)} />
      ) : field.type === "select" ? (
        <Select value={value ?? ""} onChange={(e) => onChange(field.path, e.target.value)}>
          {(field.options || TONE_OPTIONS).map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      ) : field.type === "color" ? (
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={value || "#2563EB"}
            onChange={(e) => onChange(field.path, e.target.value)}
            className="w-11 h-11 rounded-2xl border border-slate-200 bg-white p-1 cursor-pointer shrink-0"
            aria-label={`${field.label} colour picker`}
          />
          <TextInput value={value ?? ""} onChange={(e) => onChange(field.path, e.target.value)} />
        </div>
      ) : field.type === "list" ? (
        <ListEditor
          items={value || []}
          template={field.template || { title: "", text: "" }}
          itemLabel={field.itemLabel || "title"}
          onChange={(next) => onChange(field.path, next)}
        />
      ) : (
        <TextField value={value} onChange={(v) => onChange(field.path, v)} />
      )}
    </Field>
  );
}

/* ----------------------------------------------------------- live preview */
function HomePreview({ content, device }) {
  const c = content;
  const toneRing = { dark: "bg-slate-900 text-white", blue: "bg-blue-600 text-white", orange: "bg-orange-500 text-white", emerald: "bg-emerald-500 text-white" };
  return (
    <div className={`mx-auto transition-all ${device === "mobile" ? "w-[300px]" : "w-full"}`}>
      <div className="rounded-[26px] overflow-hidden border border-slate-200 bg-[#EEF6FF] shadow-inner">
        {/* fake navbar */}
        <div className="px-2.5 pt-2.5">
          <div className="glass rounded-full border border-white/70 px-2.5 py-1.5 flex items-center justify-between gap-2">
            <img src="/images/logo.webp" alt="BB LaundryLink" className="preserved-brand" style={{ width: 92, height: 26 }} />
            <div className="flex items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-white border border-slate-200" />
              <span className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 w-10 h-5" />
            </div>
          </div>
          {c.announcement?.enabled && (
            <div className="flex justify-center mt-1.5">
              <span className={`inline-flex items-center gap-1 text-[8px] font-bold px-2 py-0.5 rounded-full ${toneRing[c.announcement.tone] || toneRing.dark}`}>
                <Sparkles className="w-2 h-2 text-amber-400" /> {c.announcement.text || "Announcement"}
              </span>
            </div>
          )}
        </div>

        <div className="p-2.5 space-y-2.5">
          {/* hero */}
          <div className="bg-white rounded-[20px] p-3 border border-white shadow-sm relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-sky-100 blur-xl" />
            <div className="relative">
              <div className="flex flex-wrap gap-1 mb-1.5">
                <span className="text-[7px] font-black bg-amber-50 border border-amber-200 text-amber-700 px-1.5 py-0.5 rounded-full">{c.hero?.badge1}</span>
                <span className="text-[7px] font-black bg-blue-50 border border-blue-200 text-blue-700 px-1.5 py-0.5 rounded-full">{c.hero?.badge2}</span>
              </div>
              <p className="font-display font-black text-[15px] leading-[1.02] text-slate-900">
                <span className="text-gradient-blue">{c.hero?.line1?.replace("{name}", "Ritika")}</span><br />
                <span className="text-gradient-blue">{c.hero?.line2}</span><br />
                <span className="text-gradient-orange">{c.hero?.line3}</span>
              </p>
              <p className="text-[8px] text-slate-600 font-medium mt-1.5 leading-snug">{c.hero?.subtitle?.replace("{city}", "Bhubaneswar")}</p>
              <div className="mt-2 bg-slate-50 border border-slate-200 rounded-full p-1 flex items-center gap-1">
                <span className="text-[7px] font-bold text-slate-400 pl-1.5 flex-1 truncate">{c.hero?.searchPlaceholder}</span>
                <span className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white text-[7px] font-black px-2 py-1">{c.hero?.searchCta}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex -space-x-1">
                  {[0, 1, 2].map((i) => <img key={i} src="/images/avatar-sample.webp" alt="" className="w-4 h-4 rounded-full border border-white object-cover" />)}
                </div>
                <div className="leading-none">
                  <p className="text-[7px] font-black">{c.stats?.users?.value} {c.stats?.users?.label}</p>
                  <p className="text-[6px] text-slate-500 font-semibold">★ {c.stats?.users?.rating} {c.stats?.users?.ratingLabel}</p>
                </div>
                <div className="w-px h-4 bg-slate-200" />
                <div className="leading-none">
                  <p className="text-[7px] font-black">{c.stats?.partners?.value} {c.stats?.partners?.label}</p>
                  <p className="text-[6px] text-slate-500 font-semibold">Near Bhubaneswar</p>
                </div>
              </div>
            </div>
          </div>

          {/* how it works */}
          {c.howItWorks && (
            <div className="bg-white rounded-[20px] p-2.5 border border-white shadow-sm">
              <p className="font-display font-black text-[9px] text-center">{c.howItWorks.title} <span className="text-gradient-orange">{c.howItWorks.highlight}</span></p>
              <div className="grid grid-cols-3 gap-1.5 mt-1.5">
                {(c.howItWorks.steps || []).map((s, i) => (
                  <div key={i} className="rounded-2xl bg-slate-50 border border-slate-100 p-1.5 text-center">
                    <span className={`block w-5 h-5 mx-auto rounded-lg ${(s.tone === "orange" && "bg-orange-500") || (s.tone === "emerald" && "bg-emerald-500") || "bg-blue-600"}`} />
                    <p className="text-[6.5px] font-black mt-1 leading-tight">{s.title}</p>
                    <p className="text-[5.5px] text-slate-500 font-semibold leading-tight mt-0.5 line-clamp-2">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* offers */}
          {c.offers && (
            <div>
              <p className="font-display font-black text-[9px] mb-1 px-1">🏷 {c.offers.title}</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(c.offers.items || []).map((o, i) => (
                  <div key={i} className={`rounded-2xl p-1.5 text-white ${o.tone === "blue" ? "bg-gradient-to-br from-blue-600 to-sky-500" : o.tone === "violet" ? "bg-gradient-to-br from-violet-600 to-indigo-500" : "bg-gradient-to-br from-orange-500 to-amber-500"}`}>
                    <p className="text-[6.5px] font-black leading-tight">{o.title}</p>
                    <p className="text-[5.5px] text-white/80 font-semibold mt-0.5 line-clamp-2">{o.text}</p>
                    <p className="text-[5px] font-black mt-1 bg-white text-slate-900 rounded-full px-1 py-0.5 inline-block">{o.code}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* trust */}
          {c.trustStrip && (
            <div className="bg-white rounded-[20px] px-2 py-2 grid grid-cols-4 gap-1 shadow-sm">
              {c.trustStrip.map((t, i) => (
                <div key={i} className="text-center">
                  <span className={`block w-4 h-4 mx-auto rounded-md ${CHIP[t.tone] || "bg-blue-100 text-blue-600"}`} />
                  <p className="text-[5.5px] font-black mt-0.5 leading-tight">{t.title}</p>
                  <p className="text-[5px] text-slate-500 font-bold leading-tight">{t.text}</p>
                </div>
              ))}
            </div>
          )}

          <p className="text-center text-[6px] font-bold text-slate-400 pb-1">{c.footer?.text} • {c.footer?.sub}</p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- main panel */
export function CmsPanel({ db, notify }) {
  // `draftKey` bumps whenever the store changes from elsewhere (publish/reset),
  // so the editor re-seeds without a setState-in-effect cascade.
  const [draftState, setDraftState] = useState({ key: db.home, value: db.home });
  const [openSection, setOpenSection] = useState("hero");
  const [device, setDevice] = useState("desktop");
  const [previewOpen, setPreviewOpen] = useState(false);

  const draft = draftState.key === db.home ? draftState.value : db.home;
  const setDraft = (updater) => setDraftState({ key: db.home, value: typeof updater === "function" ? updater(draft) : updater });

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(db.home), [draft, db.home]);

  const setValue = (path, value) => setDraft((prev) => setPath(prev, path, value));

  const publish = () => { adminActions.saveHomeContent(draft); notify("Home page published — customers see it now"); };
  const discard = () => { setDraft(db.home); notify("Draft discarded"); };

  const duplicate = (sectionId, value, kind) => {
    const copy = JSON.parse(JSON.stringify(value));
    copy.id = `${sectionId}-copy-${Date.now()}`;
    copy.label = `${copy.label || copy.name || "Section"} (copy)`;
    copy.enabled = true;
    const sections = [...(draft.sections || [])];
    const at = sections.findIndex((s) => s.id === sectionId);
    sections.splice(at + 1, 0, copy);
    setDraft((prev) => ({ ...prev, sections }));
    notify("Section duplicated — sidebar content only", );
    void kind;
  };

  const moveSection = (sectionId, dir) => {
    const sections = [...(draft.sections || [])];
    const at = sections.findIndex((s) => s.id === sectionId);
    const target = at + dir;
    if (at < 0 || target < 0 || target >= sections.length) return;
    [sections[at], sections[target]] = [sections[target], sections[at]];
    setDraft((prev) => ({ ...prev, sections }));
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionHead
          title="Home page CMS"
          sub="Edit every word customers see. Nothing here needs a code change."
          right={
            <div className="flex flex-wrap gap-2">
              <Btn size="sm" variant="ghost" onClick={() => setPreviewOpen(true)}><Eye className="w-3.5 h-3.5" /> Preview</Btn>
              <Btn size="sm" variant="ghost" onClick={() => { adminActions.resetHomeContent(); notify("Home content restored to defaults"); }}><RefreshCw className="w-3.5 h-3.5" /> Reset</Btn>
              <Btn size="sm" onClick={publish} disabled={!dirty}><Save className="w-3.5 h-3.5" /> Publish</Btn>
            </div>
          }
        />
        {dirty && (
          <div className="mt-3 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-[11px] font-black text-amber-800 flex-1">You have unpublished changes.</p>
            <Btn size="sm" variant="ghost" onClick={discard}>Discard</Btn>
            <Btn size="sm" variant="orange" onClick={publish}>Publish now</Btn>
          </div>
        )}

        <div className="mt-4 grid lg:grid-cols-12 gap-4">
          {/* section rail */}
          <div className="lg:col-span-4 space-y-2">
            <div className="lg:hidden">
              <Select value={openSection} onChange={(e) => setOpenSection(e.target.value)}>
                {CMS_SCHEMA.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </Select>
            </div>
            <div className="hidden lg:block space-y-1.5">
              {CMS_SCHEMA.map((section) => {
                const Icon = SECTION_ICONS[section.icon] || Type;
                const active = openSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setOpenSection(section.id)}
                    className={`w-full text-left flex items-center gap-2.5 p-2.5 rounded-2xl border transition ${active ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-white border-slate-200 hover:border-blue-300"}`}
                  >
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${active ? "bg-white/15 text-white" : "bg-blue-50 text-blue-600"}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-black truncate">{section.label}</span>
                      <span className={`block text-[10px] font-semibold truncate ${active ? "text-white/60" : "text-slate-500"}`}>{section.hint}</span>
                    </span>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${active ? "text-white/70" : "text-slate-300"}`} />
                  </button>
                );
              })}
            </div>

            {/* section order + visibility */}
            <div className="mt-2 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Section order & visibility</p>
              <div className="space-y-1">
                {(draft.sections || []).map((s, i) => (
                  <div key={s.id} className="flex items-center gap-1.5 bg-white rounded-xl border border-slate-200 px-2 py-1.5">
                    <span className="text-[10px] font-black text-slate-400 w-4">{i + 1}</span>
                    <span className={`text-[11px] font-bold flex-1 truncate ${s.enabled ? "text-slate-800" : "text-slate-400 line-through"}`}>{s.label}</span>
                    <button onClick={() => moveSection(s.id, -1)} disabled={i === 0} aria-label={`Move ${s.label} up`} className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center disabled:opacity-30"><ArrowUp className="w-3 h-3" /></button>
                    <button onClick={() => moveSection(s.id, 1)} disabled={i === (draft.sections || []).length - 1} aria-label={`Move ${s.label} down`} className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center disabled:opacity-30"><ArrowDown className="w-3 h-3" /></button>
                    <button onClick={() => { setDraft((prev) => ({ ...prev, sections: prev.sections.map((x) => x.id === s.id ? { ...x, enabled: !x.enabled } : x) })); }} className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center" aria-label={`Toggle ${s.label}`}>
                      {s.enabled ? <Eye className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    </button>
                    <button onClick={() => duplicate(s.id, s, "section")} aria-label={`Duplicate ${s.label}`} className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center"><Copy className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* editor */}
          <div className="lg:col-span-8">
            {CMS_SCHEMA.filter((s) => s.id === openSection).map((section) => (
              <div key={section.id} className="space-y-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-black text-base text-slate-900">{section.label}</h3>
                  <Pill tone="blue">{section.hint}</Pill>
                </div>
                {section.fields.map((field) => (
                  <SchemaField key={field.path} field={field} content={draft} onChange={setValue} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Sheet open={previewOpen} onClose={() => setPreviewOpen(false)} title="Home page preview" sub="Draft content — not yet published" width="max-w-3xl">
        <div className="flex justify-center gap-1.5 mb-4">
          {[{ id: "desktop", icon: Monitor, label: "Desktop" }, { id: "mobile", icon: Smartphone, label: "Mobile" }].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setDevice(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-black border ${device === id ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-600"}`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>
        <HomePreview content={draft} device={device} />
        <div className="flex gap-2 mt-4">
          <Btn variant="ghost" className="flex-1" onClick={() => setPreviewOpen(false)}>Keep editing</Btn>
          <Btn className="flex-1" onClick={() => { publish(); setPreviewOpen(false); }}><Check className="w-4 h-4" /> Publish</Btn>
        </div>
      </Sheet>
    </div>
  );
}

export { HomePreview };
