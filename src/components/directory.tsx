import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath, type BillingCycle, type CategoryId, type PricingModel } from "../lib/catalog";
import { DEFAULT_JOBS, DEFAULT_USERS } from "../lib/constants";
import { fmt } from "../lib/i18n";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem { slug: string; name: string; website: string; githubUrl: string; description: string; topic: string; stars: number; license: string; sourceUpdatedAt: string; }

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const [users, setUsers] = useState(DEFAULT_USERS);
  const [jobs, setJobs] = useState(DEFAULT_JOBS);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [modelFilter, setModelFilter] = useState<PricingModel | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"table" | "grid">("table");
  const [limit, setLimit] = useState(25);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);
  const [presetMsg, setPresetMsg] = useState("");

  useEffect(() => {
    fetch("/api/discovery/items").then((r) => (r.ok ? r.json() : null)).then((raw) => {
      const d = raw as { ok?: boolean; items?: DiscoveredItem[] } | null;
      if (d?.ok && Array.isArray(d.items)) setDiscovered(d.items.slice(0, 6));
    }).catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ users, jobs, cycle }), [users, jobs, cycle]);
  const range = useMemo(() => middleRange(inputs), [inputs]);
  const catCounts = useMemo(() => { const map: Record<string, number> = { all: items.length }; for (const c of CATEGORIES) map[c] = 0; for (const it of items) map[it.cat] = (map[it.cat] || 0) + 1; return map; }, []);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);
  const rateCount = useMemo(() => items.filter((it) => it.rate !== null).length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (modelFilter !== "all" && it.model !== modelFilter) return false;
      if (q && !`${it.name} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.rate?.note || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const ea = estimateMonthly(a, inputs); const eb = estimateMonthly(b, inputs);
      if (sort === "low") return (ea ?? 1e9) - (eb ?? 1e9) || a.name.localeCompare(b.name);
      if (sort === "high") return (eb ?? -1) - (ea ?? -1) || a.name.localeCompare(b.name);
      const rank = (x: typeof a) => (x.model === "commercial" ? 0 : x.model === "freemium" ? 1 : x.model === "oss" ? 2 : 3);
      return rank(a) - rank(b) || (b.oss?.stars || 0) - (a.oss?.stars || 0) || a.name.localeCompare(b.name);
    });
  }, [cat, modelFilter, query, sort, inputs]);

  const visible = filtered.slice(0, limit);
  const toggleCompare = (slug: string) => setCompareSlugs((p) => p.includes(slug) ? p.filter((x) => x !== slug) : p.length >= 2 ? [p[1], slug] : [...p, slug]);
  const savePreset = async () => {
    setPresetMsg("");
    try {
      const r = await fetch("/api/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label: `${users} users · ${jobs} jobs (${cycle})`, users, jobs, cycle }) });
      if (r.status === 401) { setPresetMsg(m.signInRequiredPreset); return; }
      setPresetMsg(r.ok ? m.ctaSavedPreset : m.buyCheckoutErr);
    } catch { setPresetMsg(m.buyCheckoutErr); }
  };
  const priceDisplay = (it: typeof items[number]) => {
    const est = estimateMonthly(it, inputs);
    return est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <main className="ib-main">
      <section className="ib-hero-band">
        <div className="ib-hero-left">
          <span className="ib-eyebrow">{fmt(m.badgeCount, { count: items.length })}</span>
          <h1>{m.heroTitle}</h1>
          <p>{m.heroSubtitle}</p>
        </div>
        <div className="ib-kpi-stack">
          <div><div className="ib-kpi-val">{items.length}</div><div className="ib-kpi-lbl">{m.colPlatform}</div></div>
          <div><div className="ib-kpi-val">{rateCount}</div><div className="ib-kpi-lbl">{m.filterVerifiedUsd}</div></div>
          <div><div className="ib-kpi-val">{ossCount}</div><div className="ib-kpi-lbl">{m.filterOss}</div></div>
        </div>
      </section>

      <section className="ib-calc-strip" aria-label="Estimator">
        <div className="ib-field"><label htmlFor="ib-users">{m.usersLabel}</label><input id="ib-users" type="number" min={1} max={5000} value={users} onChange={(e) => setUsers(Math.max(1, Number(e.target.value) || DEFAULT_USERS))} /></div>
        <div className="ib-field"><label htmlFor="ib-jobs">{m.jobsLabel}</label><input id="ib-jobs" type="number" min={0} max={500000} step={25} value={jobs} onChange={(e) => setJobs(Math.max(0, Number(e.target.value) || 0))} /></div>
        <div className="ib-field"><label htmlFor="ib-cycle">{m.cycleLabel}</label><select id="ib-cycle" value={cycle} onChange={(e) => setCycle(e.target.value as BillingCycle)}><option value="annual">{m.cycleAnnual}</option><option value="monthly">{m.cycleMonthly}</option></select></div>
        <div><span className="ib-est-readout-lbl">{m.estLabel} ({fmt(m.estRangeNote, { n: range.sampleCount })})</span><div className="ib-est-readout-val">{formatMoney(range.low)} – {formatMoney(range.high)}{m.perMoSuffix}</div></div>
        <div className="ib-calc-ctas">
          <a className="ib-btn ib-btn-cyan" href={localizePath(`/export?users=${users}&jobs=${jobs}&cycle=${cycle}`, locale)}>{m.ctaWorkbook}</a>
          <button type="button" className="ib-btn ib-btn-outline" onClick={savePreset}>{m.ctaSavePreset}</button>
        </div>
      </section>
      {presetMsg && <p style={{ marginTop: -10, marginBottom: 14, fontSize: 13, color: "var(--ib-cyan)" }}>{presetMsg}</p>}

      <div className="ib-tabs" role="tablist" aria-label={m.colCategory}>
        <button type="button" className={`ib-tab ${cat === "all" ? "is-active" : ""}`} onClick={() => { setCat("all"); setLimit(25); }}><span>{m.catAll}</span><span className="ib-tab-cnt">{catCounts.all}</span></button>
        {CATEGORIES.map((c) => <button key={c} type="button" className={`ib-tab ${cat === c ? "is-active" : ""}`} onClick={() => { setCat(c); setLimit(25); }}><span>{catLabel(c, m)}</span><span className="ib-tab-cnt">{catCounts[c] || 0}</span></button>)}
      </div>

      <div className="ib-toolbar">
        <input className="ib-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(25); }} placeholder={m.searchPlaceholder} aria-label={m.searchPlaceholder} />
        <select className="ib-select" value={modelFilter} onChange={(e) => { setModelFilter(e.target.value as PricingModel | "all"); setLimit(25); }} aria-label={m.colModel}>
          <option value="all">{m.filterAllPricing}</option><option value="commercial">{m.filterVerifiedUsd}</option><option value="freemium">{m.filterFreemium}</option><option value="oss">{m.filterOss}</option><option value="quote">{m.filterQuote}</option>
        </select>
        <select className="ib-select" value={sort} onChange={(e) => setSort(e.target.value as "rec" | "low" | "high" | "name")} aria-label="Sort">
          <option value="rec">{m.sortRecommended}</option><option value="low">{m.sortLowest}</option><option value="high">{m.sortHighest}</option><option value="name">{m.sortName}</option>
        </select>
        <div className="ib-view-toggle" role="group" aria-label="View mode">
          <button type="button" className={view === "table" ? "is-active" : ""} onClick={() => setView("table")}>{m.viewTable}</button>
          <button type="button" className={view === "grid" ? "is-active" : ""} onClick={() => setView("grid")}>{m.viewGrid}</button>
        </div>
      </div>

      <div className="ib-meta-bar"><span>{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</span>{compareSlugs.length > 0 && <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>}</div>

      {view === "table" ? (
        <div className="ib-table-wrap">
          <table className="ib-table">
            <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colModel}</th><th>{m.colUnit}</th><th>{m.colEstMo}</th><th>{m.colAction}</th></tr></thead>
            <tbody>
              {visible.map((it) => (
                <tr key={it.slug}>
                  <td>
                    <div className="ib-name-cell">
                      <img className="ib-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={28} height={28} loading="lazy" />
                      <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ textDecoration: "none", fontWeight: 600 }}>{it.name}</a>
                    </div>
                  </td>
                  <td><span className="ib-badge">{catLabel(it.cat, m)}</span></td>
                  <td><span className={`ib-badge ${it.model === "commercial" ? "ib-badge-commercial" : it.model === "freemium" ? "ib-badge-freemium" : it.model === "oss" ? "ib-badge-oss" : ""}`}>{modelLabel(it.model, m)}</span></td>
                  <td style={{ color: "var(--ib-ink-muted)" }}>{unitLabel(it.rate, it.model, m)}</td>
                  <td style={{ fontFamily: "var(--ib-font-mono)", fontWeight: 600 }}>{priceDisplay(it)}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button type="button" className="ib-btn ib-btn-outline" style={{ padding: "5px 9px", fontSize: 12 }} onClick={() => toggleCompare(it.slug)}>{compareSlugs.includes(it.slug) ? "✓ " : ""}{m.btnCompare}</button>
                      <a className="ib-btn ib-btn-ghost" style={{ padding: "5px 8px", fontSize: 12 }} href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="ib-card-grid">
          {visible.map((it) => (
            <article key={it.slug} className="ib-card">
              <a href={localizePath(`/tools/${it.slug}`, locale)}><img className="ib-card-thumb" src={previewPath(it.slug)} alt={`${it.name} homepage preview`} width={480} height={300} loading="lazy" /></a>
              <div className="ib-card-inner">
                <div style={{ display: "flex", gap: 9, alignItems: "center" }}><img className="ib-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={28} height={28} loading="lazy" /><a href={localizePath(`/tools/${it.slug}`, locale)} style={{ textDecoration: "none", fontFamily: "var(--ib-font-display)", fontSize: 16.5, fontWeight: 700 }}>{it.name}</a></div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><span className="ib-badge">{catLabel(it.cat, m)}</span><span className={`ib-badge ${it.model === "commercial" ? "ib-badge-commercial" : it.model === "freemium" ? "ib-badge-freemium" : it.model === "oss" ? "ib-badge-oss" : ""}`}>{modelLabel(it.model, m)}</span></div>
                <p className="ib-card-desc">{it.rate?.note || it.desc}</p>
                <div className="ib-card-foot"><div><div className="ib-price-num">{priceDisplay(it)}</div><div className="ib-price-sub">{unitLabel(it.rate, it.model, m)}</div></div><button type="button" className="ib-btn ib-btn-outline" style={{ padding: "5px 9px", fontSize: 12 }} onClick={() => toggleCompare(it.slug)}>{compareSlugs.includes(it.slug) ? "✓ " : ""}{m.btnCompare}</button></div>
              </div>
            </article>
          ))}
        </div>
      )}

      {filtered.length > visible.length && <div className="ib-load-more"><button type="button" className="ib-btn ib-btn-outline" onClick={() => setLimit((n) => n + 25)}>{fmt(m.loadMore, { remaining: filtered.length - visible.length })}</button></div>}

      {discovered.length > 0 && (
        <section className="ib-section">
          <div className="ib-section-head"><h2>{m.ossSectionTitle}</h2><p>{m.ossSectionSub}</p></div>
          <div className="ib-grid-3">
            {discovered.map((d) => (
              <article key={d.slug} className="ib-panel-soft">
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                  <strong style={{ fontFamily: "var(--ib-font-display)" }}><a href={d.githubUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>{d.name}</a></strong>
                  <span className="ib-badge ib-badge-oss">{d.license} · {d.stars.toLocaleString("en-US")}★</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "var(--ib-ink-muted)" }}>{d.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="ib-section ib-panel-soft"><h3 style={{ fontSize: 16, marginBottom: 6 }}>{m.disclaimerTitle}</h3><p style={{ margin: 0, fontSize: 13.5, color: "var(--ib-ink-muted)" }}>{m.disclaimerBody}</p></section>

      {compareSlugs.length > 0 && (
        <div className="ib-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && <a className="ib-btn ib-btn-cyan" style={{ padding: "6px 12px", fontSize: 12.5 }} href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>{m.compareBarOpen}</a>}
          <button type="button" className="ib-btn ib-btn-outline" style={{ padding: "6px 10px", fontSize: 12.5 }} onClick={() => setCompareSlugs([])}>{m.compareBarClear}</button>
        </div>
      )}
    </main>
  );
}
