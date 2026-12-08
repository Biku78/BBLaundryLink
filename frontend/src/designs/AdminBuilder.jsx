import { useMemo, useState } from "react";
import { Plus, Trash2, Copy, Eye, EyeOff, ArrowUp, ArrowDown, Save, RefreshCw, Palette, Type, Globe, Monitor, Smartphone, Undo2, Redo2, Sparkles, Layers, LayoutGrid, Image as ImageIcon, Megaphone, Activity, Percent, ShieldCheck, HelpCircle, Mail, Minus, Columns3, Store, GripVertical, AlertCircle, Search } from "lucide-react";
import { Card, Pill, Btn, Field, TextInput, Select, Toggle, Sheet } from "./AdminUI";
import { CHIP } from "./adminTones";
import { adminActions } from "../services/adminApi";
import { BLOCK_TYPES, BLOCK_GROUPS, THEME_PRESETS, FONT_OPTIONS, RADIUS_OPTIONS, DENSITY_OPTIONS, newBlock, themeVars } from "../data/pageDesign";
import { PageRenderer } from "./BlockRenderer";

const TYPE_ICONS = {
  heroBento: Sparkles, heroCenter: Type, stats: Activity, marquee: Megaphone,
  categories: LayoutGrid, text: Type, imageText: ImageIcon, howItWorks: Layers,
  offers: Percent, trust: ShieldCheck, partners: Store, cta: Megaphone,
  banner: Megaphone, image: ImageIcon, newsletter: Mail, faq: HelpCircle,
  divider: Minus, columns: Columns3,
};

/* ------------------------------------------------------------ field input */
function BlockField({ field, value, onChange }) {
  if (field.type === "toggle") {
    return (
      <div className="flex items-center justify-between gap-3 py-2">
        <span className="text-xs font-black text-slate-700">{field.label}</span>
        <Toggle checked={!!value} label={field.label} onChange={onChange} />
      </div>
    );
  }
  if (field.type === "textarea") {
    return (
      <Field label={field.label} hint={field.hint}>
        <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-sm font-semibold outline-none focus:border-blue-400 focus:bg-white" />
      </Field>
    );
  }
  if (field.type === "select") {
    return (
      <Field label={field.label} hint={field.hint}>
        <Select value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          {(field.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      </Field>
    );
  }
  if (field.type === "number") {
    return (
      <Field label={field.label} hint={field.hint}>
        <TextInput type="number" value={value ?? ""} onChange={(e) => onChange(Number(e.target.value))} />
      </Field>
    );
  }
  if (field.type === "image") {
    return (
      <Field label={field.label} hint="Use any path from /public/images">
        <div className="flex gap-2 items-center">
          <img src={value} alt="" className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" />
          <TextInput value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="/images/hero.webp" />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {["/images/landing-fresh.webp", "/images/bento-hero.webp", "/images/bento-freshwash.webp", "/images/bento-ecowash.webp", "/images/dashboard-banner.webp"].map((src) => (
            <button key={src} onClick={() => onChange(src)} className={`w-10 h-10 rounded-lg overflow-hidden border-2 ${value === src ? "border-blue-500" : "border-transparent"}`}>
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </Field>
    );
  }
  if (field.type === "repeater") {
    const items = value || [];
    const update = (i, key, v) => onChange(items.map((item, idx) => (idx === i ? { ...item, [key]: v } : item)));
    return (
      <Field label={field.label} hint={field.hint}>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-2.5 bg-white">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[9px] font-black flex items-center justify-center">{i + 1}</span>
                <span className="text-[10px] font-black text-slate-600 truncate flex-1">{item[field.itemLabel] || "(empty)"}</span>
                <button onClick={() => { const n = [...items]; if (i > 0) [n[i - 1], n[i]] = [n[i], n[i - 1]]; onChange(n); }} aria-label="Move up" className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center"><ArrowUp className="w-3 h-3" /></button>
                <button onClick={() => { const n = [...items]; if (i < n.length - 1) [n[i + 1], n[i]] = [n[i], n[i + 1]]; onChange(n); }} aria-label="Move down" className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center"><ArrowDown className="w-3 h-3" /></button>
                <button onClick={() => onChange(items.filter((_, idx) => idx !== i))} aria-label="Delete item" className="w-6 h-6 rounded bg-red-50 text-red-500 flex items-center justify-center"><Trash2 className="w-3 h-3" /></button>
              </div>
              <div className="space-y-1.5">
                {Object.keys(field.template || {}).map((key) => (
                  <div key={key}>
                    <span className="text-[9px] font-black uppercase text-slate-400">{key}</span>
                    <TextInput value={item[key] ?? ""} onChange={(e) => update(i, key, e.target.value)} className="mt-0.5 !py-1.5 !text-xs" />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <Btn size="sm" variant="soft" onClick={() => onChange([...items, { ...(field.template || {}) }])}><Plus className="w-3 h-3" /> Add</Btn>
        </div>
      </Field>
    );
  }
  if (field.type === "stringList") {
    const items = value || [];
    return (
      <Field label={field.label} hint={field.hint}>
        <div className="space-y-1.5">
          {items.map((text, i) => (
            <div key={i} className="flex gap-1.5">
              <TextInput value={text} onChange={(e) => onChange(items.map((t, idx) => (idx === i ? e.target.value : t)))} className="!py-1.5 !text-xs" />
              <button onClick={() => onChange(items.filter((_, idx) => idx !== i))} aria-label="Delete line" className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center shrink-0"><Trash2 className="w-3 h-3" /></button>
            </div>
          ))}
          <Btn size="sm" variant="soft" onClick={() => onChange([...items, field.placeholder || ""])}><Plus className="w-3 h-3" /> Add line</Btn>
        </div>
      </Field>
    );
  }
  return (
    <Field label={field.label} hint={field.hint}>
      <TextInput value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

/* -------------------------------------------------------- inline canvas */
function CanvasBlock({ block, selected, onSelect, children }) {
  const def = BLOCK_TYPES[block.type];
  const IconCmp = TYPE_ICONS[block.type] || Layers;
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onSelect(block.id); }}
      className={`relative group cursor-pointer transition-all rounded-[10px] ${selected ? "ring-2 ring-blue-500 ring-offset-4 ring-offset-transparent" : "hover:ring-2 hover:ring-blue-200 hover:ring-offset-4"}`}
    >
      <div className={`absolute -top-3 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black transition ${selected ? "bg-blue-600 text-white" : "bg-slate-900/80 text-white opacity-0 group-hover:opacity-100"}`}>
        <IconCmp className="w-2.5 h-2.5" /> {def?.label || block.type}
      </div>
      {children}
      {!block.enabled && (
        <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[1px] rounded-[10px] flex items-center justify-center">
          <span className="bg-white text-slate-800 text-[10px] font-black px-3 py-1 rounded-full">Hidden</span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- the panel */
export function BuilderPanel({ db, notify, partners = [] }) {
  const design = db.design;
  const [draft, setDraft] = useState(design);
  const [selectedId, setSelectedId] = useState(design.blocks?.[0]?.id || null);
  const [tab, setTab] = useState("blocks");
  const [device, setDevice] = useState("desktop");
  const [canvasMode, setCanvasMode] = useState("section");
  const [addOpen, setAddOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const [libraryGroup, setLibraryGroup] = useState("all");
  const [draggedId, setDraggedId] = useState(null);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(design), [draft, design]);

  const commit = (next) => {
    setHistory((h) => [...h.slice(-24), draft]);
    setFuture([]);
    setDraft(next);
  };

  const undo = () => {
    if (!history.length) return;
    setFuture((f) => [draft, ...f]);
    setDraft(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
  };
  const redo = () => {
    if (!future.length) return;
    setHistory((h) => [...h, draft]);
    setDraft(future[0]);
    setFuture((f) => f.slice(1));
  };

  const blocks = draft.blocks || [];
  const selectedBlock = blocks.find((block) => block.id === selectedId);
  const selectedDef = selectedBlock && BLOCK_TYPES[selectedBlock.type];
  const selectedIndex = blocks.findIndex((block) => block.id === selectedId);
  const canvasBlocks = canvasMode === "page" ? blocks : selectedBlock ? [selectedBlock] : [];
  const selectAdjacent = (offset) => {
    const nextIndex = selectedIndex + offset;
    if (nextIndex >= 0 && nextIndex < blocks.length) { setSelectedId(blocks[nextIndex].id); setCanvasMode("section"); }
  };
  const libraryTypes = Object.entries(BLOCK_TYPES).filter(([type, def]) =>
    (libraryGroup === "all" || BLOCK_GROUPS.find((group) => group.id === libraryGroup)?.types.includes(type)) &&
    `${def.label} ${def.hint}`.toLowerCase().includes(librarySearch.toLowerCase()),
  );
  const dropBefore = (targetId) => {
    if (!draggedId || draggedId === targetId) return;
    const next = [...blocks];
    const from = next.findIndex((block) => block.id === draggedId);
    if (from < 0) return;
    const [moving] = next.splice(from, 1);
    const to = next.findIndex((block) => block.id === targetId);
    if (to < 0) return;
    next.splice(to, 0, moving);
    commit({ ...draft, blocks: next });
    setDraggedId(null);
  };

  const patchBlock = (id, patch) => commit({ ...draft, blocks: blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)) });
  const moveBlock = (id, dir) => {
    const index = blocks.findIndex((b) => b.id === id);
    const target = index + dir;
    if (index < 0 || target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    commit({ ...draft, blocks: next });
  };
  const removeBlock = (id) => {
    const index = blocks.findIndex((block) => block.id === id);
    const remaining = blocks.filter((block) => block.id !== id);
    commit({ ...draft, blocks: remaining });
    if (selectedId === id) setSelectedId(remaining[Math.min(index, remaining.length - 1)]?.id || null);
  };
  const duplicateBlock = (id) => {
    const source = blocks.find((b) => b.id === id);
    if (!source) return;
    const copy = { ...JSON.parse(JSON.stringify(source)), id: `blk-${Date.now()}`, label: `${source.label || BLOCK_TYPES[source.type]?.label} copy` };
    const at = blocks.findIndex((b) => b.id === id);
    const next = [...blocks];
    next.splice(at + 1, 0, copy);
    commit({ ...draft, blocks: next });
    setSelectedId(copy.id);
    notify("Section duplicated");
  };
  const addBlock = (type) => {
    const block = newBlock(type);
    const next = [...blocks, block];
    commit({ ...draft, blocks: next });
    setSelectedId(block.id);
    setCanvasMode("section");
    setAddOpen(false);
    setLibraryOpen(false);
    setTab("blocks");
    notify(`${BLOCK_TYPES[type].label} added`);
  };

  const patchTheme = (patch) => setDraft((prev) => ({ ...prev, theme: { ...prev.theme, ...patch } }));
  const applyPreset = (key) => {
    commit({ ...draft, theme: { ...THEME_PRESETS[key].theme } });
    notify(`${THEME_PRESETS[key].label} palette applied`);
  };

  const publish = () => { adminActions.saveDesign(draft); notify("Saved in this browser — preview updated"); };
  const discard = () => { setDraft(design); setSelectedId(design.blocks?.some((block) => block.id === selectedId) ? selectedId : design.blocks?.[0]?.id || null); setHistory([]); setFuture([]); notify("Draft discarded"); };

  const vars = { city: "Bhubaneswar", name: "Ritika" };

  return (
    <div className="builder-workspace space-y-4">
      {/* toolbar */}
      <Card pad="p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="builder-eyebrow">YOUR WEBSITE <span>›</span> PAGE BUILDER</p><p className="font-display font-black text-base text-slate-900 leading-tight">Home page builder <span className="builder-live">● Browser preview</span></p>
            <p className="text-[11px] font-semibold text-slate-500">
              Choose a section, make it yours, and preview your changes.
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={undo} disabled={!history.length} aria-label="Undo" className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center disabled:opacity-30"><Undo2 className="w-4 h-4" /></button>
            <button onClick={redo} disabled={!future.length} aria-label="Redo" className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center disabled:opacity-30"><Redo2 className="w-4 h-4" /></button>
          </div>
          <Btn size="sm" variant="ghost" onClick={() => { adminActions.resetDesign(); const reset = adminActions.getDesign(); setDraft(reset); setSelectedId(reset.blocks?.[0]?.id || null); setCanvasMode("section"); notify("Builder reset to the shipped layout"); }}><RefreshCw className="w-3.5 h-3.5" /> Reset</Btn>
          <Btn size="sm" onClick={publish} disabled={!dirty}><Save className="w-3.5 h-3.5" /> Publish</Btn>
        </div>
        {dirty && (
          <div className="mt-3 flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-[11px] font-black text-amber-800 flex-1">Unpublished changes</p>
            <Btn size="sm" variant="ghost" onClick={discard}>Discard</Btn>
            <Btn size="sm" variant="orange" onClick={publish}>Publish now</Btn>
          </div>
        )}
      </Card>

      <div className="builder-journey" aria-label="Editing steps"><div><span>01</span><strong>Choose</strong><small>Select a section</small></div><i /><div><span>02</span><strong>Make it yours</strong><small>Edit content on the right</small></div><i /><div><span>03</span><strong>Preview & publish</strong><small>Saved in this browser</small></div></div>
      <div className="builder-layout">
        {/* left rail: blocks / theme / seo */}
        <div className="builder-library space-y-3">
          <div className="flex bg-white rounded-full p-1 border border-slate-200">
            {[{ id: "blocks", label: "Sections", icon: Layers }, { id: "theme", label: "Design", icon: Palette }, { id: "seo", label: "SEO", icon: Globe }].map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)} className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-full text-[11px] font-black transition ${tab === id ? "bg-slate-900 text-white" : "text-slate-500"}`}>
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </div>

          {tab === "blocks" && (
            <div className="builder-library-stack space-y-3">
            {libraryOpen && <Card pad="p-3" className="builder-library-card" role="region" aria-label="Sections library">
              <div className="builder-library-heading"><div><p>Sections library</p><span>Build your page, your way</span></div><Layers size={17} /></div>
              <label className="builder-search"><Search size={15} /><input value={librarySearch} onChange={(event) => setLibrarySearch(event.target.value)} placeholder="Search sections..." aria-label="Search sections" /></label>
              <div className="builder-filters">
                <button className={libraryGroup === "all" ? "active" : ""} onClick={() => setLibraryGroup("all")}>All</button>
                {BLOCK_GROUPS.map(group => <button key={group.id} className={libraryGroup === group.id ? "active" : ""} onClick={() => setLibraryGroup(group.id)}>{group.label}</button>)}
              </div>
              <div className="builder-template-list">
                {libraryTypes.map(([type, def]) => { const IconCmp = TYPE_ICONS[type] || Layers; return <button key={type} onClick={() => addBlock(type)} className="builder-template"><span className="builder-template-art"><IconCmp size={21}/><span><b>{def.label}</b><small>{def.hint}</small></span></span><span className="builder-template-name">{def.label} <Plus size={13}/></span></button>; })}
                {!libraryTypes.length && <p className="builder-empty">No sections found.</p>}
              </div>
              <p className="builder-library-hint">Select a section to add it to your page</p>
            </Card>}
            <Card pad="p-3" className="builder-sections-card">
              <div className="flex items-center justify-between mb-2">
                <div className="builder-map-heading"><span>YOUR PAGE</span><p>Page sections</p></div>
                <Btn size="sm" onClick={() => setAddOpen(true)}><Plus className="w-3 h-3" /> Add</Btn>
              </div>
              <p className="builder-map-caption">Select a section to edit · drag to reorder</p>
              <div className="builder-map-list space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
                {blocks.map((block, i) => {
                  const def = BLOCK_TYPES[block.type];
                  const IconCmp = TYPE_ICONS[block.type] || Layers;
                  const active = block.id === selectedId;
                  return (
                    <div key={block.id} draggable onDragStart={() => setDraggedId(block.id)} onDragEnd={() => setDraggedId(null)} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); dropBefore(block.id); }} className={`builder-map-item ${active ? "is-selected" : ""}`}>
                      <button onClick={() => { setSelectedId(block.id); setCanvasMode("section"); }} aria-pressed={active} className="builder-map-select">
                        <span className="builder-map-number">{String(i + 1).padStart(2, "0")}</span>
                        <span className={`builder-map-icon ${block.enabled ? CHIP.blue : CHIP.slate}`}><IconCmp size={15} /></span>
                        <span className="builder-map-copy"><strong>{block.label || def?.label}</strong><small>{block.enabled ? "Visible on page" : "Hidden from page"}</small></span>
                        <GripVertical size={14} className="builder-map-grip" />
                      </button>
                      {active && <div className="builder-map-actions" aria-label="Selected section actions">
                        <button onClick={() => moveBlock(block.id, -1)} disabled={i === 0} aria-label="Move up" title="Move up"><ArrowUp size={14}/></button>
                        <button onClick={() => moveBlock(block.id, 1)} disabled={i === blocks.length - 1} aria-label="Move down" title="Move down"><ArrowDown size={14}/></button>
                        <button onClick={() => patchBlock(block.id, { enabled: !block.enabled })} aria-label="Toggle visibility" title={block.enabled ? "Hide section" : "Show section"}>{block.enabled ? <Eye size={14}/> : <EyeOff size={14}/>}</button>
                        <button onClick={() => duplicateBlock(block.id)} aria-label="Duplicate" title="Duplicate section"><Copy size={14}/></button>
                        <button onClick={() => removeBlock(block.id)} aria-label="Delete" title="Delete section" className="danger"><Trash2 size={14}/></button>
                      </div>}
                    </div>
                  );
                })}
                {!blocks.length && (
                  <div className="text-center py-8">
                    <Layers className="w-8 h-8 mx-auto text-slate-300" />
                    <p className="text-xs font-black text-slate-600 mt-2">Empty page</p>
                    <Btn size="sm" className="mt-2" onClick={() => setAddOpen(true)}><Plus className="w-3 h-3" /> Add your first section</Btn>
                  </div>
                )}
              </div>
              <button className="builder-browse-library" aria-expanded={libraryOpen} onClick={() => setLibraryOpen(!libraryOpen)}><Plus size={15}/>{libraryOpen ? "Close section library" : "Explore section library"}</button>
            </Card>
            </div>
          )}

          {tab === "theme" && (
            <Card pad="p-3" className="max-h-[560px] overflow-y-auto">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Palette presets</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(THEME_PRESETS).map(([key, preset]) => (
                  <button key={key} onClick={() => applyPreset(key)} className="rounded-2xl border border-slate-200 p-2 text-left hover:border-blue-400 transition">
                    <div className="flex gap-1 mb-1.5">
                      {preset.swatch.map((c) => <span key={c} className="w-4 h-4 rounded-full border border-white shadow" style={{ background: c }} />)}
                    </div>
                    <p className="text-[10px] font-black text-slate-700">{preset.label}</p>
                  </button>
                ))}
              </div>

              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mt-4 mb-2">Colours</p>
              <div className="space-y-2">
                {[["primary", "Primary"], ["accent", "Accent"], ["canvas", "Page background"], ["surface", "Card surface"], ["text", "Text"]].map(([key, label]) => (
                  <div key={key} className="flex items-center gap-2">
                    <input type="color" value={draft.theme?.[key] || "#2563EB"} onChange={(e) => patchTheme({ [key]: e.target.value })} aria-label={`${label} colour`} className="w-9 h-9 rounded-xl border border-slate-200 bg-white p-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">{label}</p>
                      <TextInput value={draft.theme?.[key] || ""} onChange={(e) => patchTheme({ [key]: e.target.value })} className="!py-1 !text-[11px]" />
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mt-4 mb-2">Typography</p>
              <Field label="Display font">
                <Select value={draft.theme?.fontDisplay} onChange={(e) => patchTheme({ fontDisplay: e.target.value })}>
                  {FONT_OPTIONS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
                </Select>
              </Field>
              <div className="mt-2">
                <Field label="Body font">
                  <Select value={draft.theme?.fontBody} onChange={(e) => patchTheme({ fontBody: e.target.value })}>
                    {FONT_OPTIONS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
                  </Select>
                </Field>
              </div>

              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mt-4 mb-2">Shape & spacing</p>
              <Field label={`Corner radius — ${draft.theme?.radius ?? 28}px`}>
                <input type="range" min={0} max={40} step={2} value={draft.theme?.radius ?? 28} onChange={(e) => patchTheme({ radius: Number(e.target.value) })} className="w-full" />
              </Field>
              <div className="flex gap-1.5 mt-1.5">
                {RADIUS_OPTIONS.map((r) => (
                  <button key={r} onClick={() => patchTheme({ radius: r })} className={`flex-1 py-1 rounded-full text-[9px] font-black border ${draft.theme?.radius === r ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-500"}`}>{r}</button>
                ))}
              </div>
              <div className="mt-3">
                <Field label="Density">
                  <div className="flex gap-1.5">
                    {DENSITY_OPTIONS.map((d) => (
                      <button key={d.value} onClick={() => patchTheme({ density: d.value })} className={`flex-1 py-1.5 rounded-full text-[10px] font-black border ${draft.theme?.density === d.value ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-500"}`}>{d.label}</button>
                    ))}
                  </div>
                </Field>
              </div>
            </Card>
          )}

          {tab === "seo" && (
            <Card pad="p-3" className="max-h-[560px] overflow-y-auto space-y-3">
              <Field label="Browser tab title"><TextInput value={draft.seo?.title || ""} onChange={(e) => setDraft((p) => ({ ...p, seo: { ...p.seo, title: e.target.value } }))} /></Field>
              <Field label="Meta description"><textarea rows={3} value={draft.seo?.description || ""} onChange={(e) => setDraft((p) => ({ ...p, seo: { ...p.seo, description: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-sm font-semibold outline-none focus:border-blue-400" /></Field>
              <Field label="Keywords"><TextInput value={draft.seo?.keywords || ""} onChange={(e) => setDraft((p) => ({ ...p, seo: { ...p.seo, keywords: e.target.value } }))} /></Field>
              <Field label="Social share image"><TextInput value={draft.seo?.ogImage || ""} onChange={(e) => setDraft((p) => ({ ...p, seo: { ...p.seo, ogImage: e.target.value } }))} /></Field>
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50">
                <span className="text-xs font-black text-slate-700">Hide from search engines</span>
                <Toggle checked={!!draft.seo?.noIndex} label="No index" onChange={(v) => setDraft((p) => ({ ...p, seo: { ...p.seo, noIndex: v } }))} />
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200">
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1">Search preview</p>
                <p className="text-[13px] font-bold text-blue-700 leading-tight line-clamp-2">{draft.seo?.title}</p>
                <p className="text-[10px] text-emerald-700 font-semibold">bbll.in</p>
                <p className="text-[11px] text-slate-600 line-clamp-3">{draft.seo?.description}</p>
              </div>

              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 pt-2">Footer</p>
              <Field label="Footer text"><TextInput value={draft.footer?.text || ""} onChange={(e) => setDraft((p) => ({ ...p, footer: { ...p.footer, text: e.target.value } }))} /></Field>
              <Field label="Footer subtext"><TextInput value={draft.footer?.sub || ""} onChange={(e) => setDraft((p) => ({ ...p, footer: { ...p.footer, sub: e.target.value } }))} /></Field>
            </Card>
          )}
        </div>

        {/* canvas */}
        <div className="builder-canvas-column">
          <div className="builder-canvas-toolbar">
            <div className="builder-view-switch" role="group" aria-label="Canvas view">
              <button type="button" className={canvasMode === "section" ? "active" : ""} aria-pressed={canvasMode === "section"} onClick={() => setCanvasMode("section")}>Section focus</button>
              <button type="button" className={canvasMode === "page" ? "active" : ""} aria-pressed={canvasMode === "page"} onClick={() => setCanvasMode("page")}>Full page</button>
            </div>
            <div className="builder-device-switch">
              {[{ id: "desktop", icon: Monitor }, { id: "tablet", icon: LayoutGrid }, { id: "mobile", icon: Smartphone }].map(({ id, icon: Icon }) => (
                <button key={id} onClick={() => setDevice(id)} aria-label={id} className={`w-9 h-9 rounded-full flex items-center justify-center ${device === id ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-500"}`}><Icon className="w-4 h-4" /></button>
              ))}
            </div>
            <Pill tone={dirty ? "amber" : "emerald"}>{dirty ? "draft" : "published"}</Pill>
          </div>
          <div className="builder-focus-nav">
            <button type="button" onClick={() => selectAdjacent(-1)} disabled={selectedIndex <= 0} aria-label="Previous section">‹</button>
            <label className="builder-section-select"><span>EDITING SECTION</span>
              <select aria-label="Choose section" value={selectedBlock?.id || ""} onChange={(event) => { setSelectedId(event.target.value || null); setCanvasMode("section"); }}>
                {!selectedBlock && <option value="">Select a section</option>}
                {blocks.map((block) => <option key={block.id} value={block.id}>{block.label || BLOCK_TYPES[block.type]?.label}{block.enabled ? "" : " (hidden)"}</option>)}
              </select>
            </label>
            <span className="builder-section-count">{selectedIndex >= 0 ? selectedIndex + 1 : 0} / {blocks.length}</span>
            <button type="button" onClick={() => selectAdjacent(1)} disabled={selectedIndex < 0 || selectedIndex >= blocks.length - 1} aria-label="Next section">›</button>
          </div>
          <div className="builder-canvas-scroller" role="region" aria-label="Page preview" tabIndex={0}>
          <div
            className="builder-canvas-surface mx-auto transition-all"
            style={{
              ...themeVars(draft.theme),
              width: device === "mobile" ? 380 : device === "tablet" ? 768 : "100%",
              maxWidth: "100%",
              background: "var(--bb-canvas)",
              borderRadius: 24,
              padding: device === "mobile" ? 14 : 20,
              fontFamily: "var(--bb-font-body)",
              border: "1px solid rgba(15,23,42,.08)",
            }}
          >
            <div className="mb-3 flex items-center justify-between gap-2 rounded-full px-3 py-2" style={{ background: "var(--bb-surface)", boxShadow: `0 8px 24px var(--bb-primary-soft)` }}>
              <img src="/images/logo.webp" alt="BB LaundryLink" style={{ width: 96, height: 26, objectFit: "contain" }} />
              <div className="flex items-center gap-1">
                <span className="w-6 h-6 rounded-full" style={{ background: "var(--bb-canvas)" }} />
                <span className="rounded-full w-12 h-6" style={{ background: "var(--bb-primary)" }} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--bb-section-gap)" }}>
              {canvasBlocks.map((block) => (
                <CanvasBlock key={block.id} block={block} selected={block.id === selectedId} onSelect={setSelectedId}>
                  <div style={{ pointerEvents: "none" }}>
                    <PageRenderer design={{ blocks: [{ ...block, enabled: true }] }} vars={vars} partners={partners} editor />
                  </div>
                </CanvasBlock>
              ))}
              {blocks.length > 0 && !selectedBlock && canvasMode === "section" && <div className="builder-canvas-placeholder"><Sparkles size={24} /><strong>Choose a section to start editing</strong><span>Select one from Page sections or the menu above.</span></div>}
              {!blocks.length && (
                <button onClick={() => setAddOpen(true)} className="border-2 border-dashed rounded-3xl py-16 text-center w-full" style={{ borderColor: "var(--bb-primary-line)" }}>
                  <Plus className="w-8 h-8 mx-auto" style={{ color: "var(--bb-primary)" }} />
                  <p className="text-xs font-black mt-2" style={{ color: "var(--bb-text)" }}>Add your first section</p>
                </button>
              )}
            </div>

            {canvasMode === "page" && <p className="text-center text-[11px] font-bold mt-5" style={{ color: "var(--bb-muted)" }}>{draft.footer?.text} • {draft.footer?.sub}</p>}
          </div>
          </div>
        </div>
        <aside className="builder-inspector" aria-label="Section settings">
          <div className="builder-inspector-tabs"><button className={tab === "blocks" ? "active" : ""} onClick={() => setTab("blocks")}><Layers size={15}/> Content</button><button className={tab === "theme" ? "active" : ""} onClick={() => setTab("theme")}><Palette size={15}/> Style</button><button aria-label="Advanced settings" className={tab === "seo" ? "active" : ""} onClick={() => setTab("seo")}><Globe size={15}/> Advanced</button></div>
          {selectedBlock && selectedDef ? <div className="builder-inspector-body">
            <div className="builder-inspector-title"><div><span>SECTION SETTINGS</span><h3>{selectedBlock.label || selectedDef.label}</h3></div><button aria-label="Close section settings" onClick={() => setSelectedId(null)}>×</button></div>
            <p className="builder-inspector-description">Change the details here. Your preview updates as you type.</p>
            <div className="builder-editing-badge"><span className="builder-editing-dot"/> Editing {selectedIndex + 1} of {blocks.length}<span>{selectedBlock.enabled ? "VISIBLE" : "HIDDEN"}</span></div>
            <div className="space-y-3">
              <Field label="Section name"><TextInput value={selectedBlock.label || ""} onChange={(e) => patchBlock(selectedBlock.id, { label: e.target.value })} /></Field>
              {selectedDef.fields.map((field) => <BlockField key={field.key} field={field} value={selectedBlock[field.key]} onChange={(value) => patchBlock(selectedBlock.id, { [field.key]: value })} />)}
            </div>
          </div> : <div className="builder-inspector-empty"><Sparkles size={24}/><h3>Select a section</h3><p>Choose a section on the canvas to edit its content.</p></div>}
        </aside>
      </div>

      {/* add section sheet */}
      <Sheet open={addOpen} onClose={() => setAddOpen(false)} title="Add a section" sub="Pick a block — you can edit every word after" width="max-w-2xl">
        <div className="space-y-4">
          {BLOCK_GROUPS.map((group) => (
            <div key={group.id}>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">{group.label}</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {group.types.map((type) => {
                  const def = BLOCK_TYPES[type];
                  const IconCmp = TYPE_ICONS[type] || Layers;
                  return (
                    <button key={type} onClick={() => addBlock(type)} className="flex items-start gap-2.5 p-3 rounded-2xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-left transition">
                      <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><IconCmp className="w-4 h-4" /></span>
                      <span className="min-w-0">
                        <span className="block text-xs font-black text-slate-800">{def.label}</span>
                        <span className="block text-[10px] font-semibold text-slate-500">{def.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Sheet>
    </div>
  );
}

export default BuilderPanel;
