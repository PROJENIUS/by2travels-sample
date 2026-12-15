import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X, Heart } from "lucide-react";
import { PACKAGES, TYPES, BUDGETS, matchesType } from "../data.js";
import { PackageCard, LeadForm, useWishlist } from "../components/Blocks.jsx";

const LENGTHS = [
  { key: "any", label: "Any length", min: 0, max: 99 },
  { key: "short", label: "2–3 nights", min: 2, max: 3 },
  { key: "mid", label: "4–5 nights", min: 4, max: 5 },
  { key: "long", label: "6+ nights", min: 6, max: 99 },
];
const SORTS = [
  { key: "popular", label: "Most popular" },
  { key: "low", label: "Price: low to high" },
  { key: "high", label: "Price: high to low" },
  { key: "short", label: "Shortest first" },
];

export default function Holidays() {
  const [params, setParams] = useSearchParams();
  const type = params.get("type") || "all";
  const q = params.get("q") || "";
  const budget = params.get("budget") || "any";
  const len = params.get("len") || "any";
  const sort = params.get("sort") || "popular";
  const saved = params.get("saved") === "1";
  const [showFilters, setShowFilters] = useState(false);
  const wish = useWishlist();

  const set = (k, v, def) => {
    const p = new URLSearchParams(params);
    if (v === def || v === "") p.delete(k); else p.set(k, v);
    setParams(p, { replace: true });
  };

  const list = useMemo(() => {
    const b = BUDGETS.find((x) => x.key === budget) || BUDGETS[0];
    const l = LENGTHS.find((x) => x.key === len) || LENGTHS[0];
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const out = PACKAGES.filter((p) => matchesType(p, type)
      && p.price >= b.min && p.price < b.max
      && p.nights >= l.min && p.nights <= l.max
      && (!saved || wish.list.includes(p.slug))
      && words.every((w) => `${p.title} ${p.place}`.toLowerCase().includes(w)));
    if (sort === "low") out.sort((a, c) => a.price - c.price);
    else if (sort === "high") out.sort((a, c) => c.price - a.price);
    else if (sort === "short") out.sort((a, c) => a.nights - c.nights);
    else out.sort((a, c) => Number(Boolean(c.best)) - Number(Boolean(a.best)));
    return out;
  }, [type, q, budget, len, sort, saved, wish.list]);

  const typeLabel = TYPES.find((t) => t.key === type)?.label || "All holidays";
  const active = [q && { k: "q", label: `“${q}”` }, budget !== "any" && { k: "budget", label: BUDGETS.find((b) => b.key === budget)?.label }, len !== "any" && { k: "len", label: LENGTHS.find((x) => x.key === len)?.label }, saved && { k: "saved", label: "Saved trips" }].filter(Boolean);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Holidays</span></nav>
          <h1 className="h1">{q ? `Holidays in ${q}` : type === "all" ? "Find your perfect holiday" : `${typeLabel} holidays`}</h1>
          <p className="lead">{PACKAGES.length} handpicked holidays from Madurai &amp; Chennai — every one can be changed to suit you.</p>
          <form className="list-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <Search size={19} />
            <input value={q} onChange={(e) => set("q", e.target.value, "")} placeholder="Search a place — Vietnam, Kashmir, Kerala…" aria-label="Search holidays" />
            {q && <button type="button" onClick={() => set("q", "", "")} aria-label="Clear search"><X size={18} /></button>}
          </form>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="tabs tabs--scroll" role="tablist" aria-label="Holiday type">
            {TYPES.map((t) => (
              <button key={t.key} type="button" role="tab" aria-selected={type === t.key} className={`tab ${type === t.key ? "is-on" : ""}`} onClick={() => set("type", t.key, "all")}>{t.label}</button>
            ))}
            <button type="button" className={`tab tab--saved ${saved ? "is-on" : ""}`} onClick={() => set("saved", saved ? "" : "1", "")}><Heart size={15} fill={saved ? "currentColor" : "none"} /> Saved ({wish.list.length})</button>
          </div>

          <div className="list-layout">
            <aside className={`filters ${showFilters ? "is-open" : ""}`} aria-label="Filters">
              <div className="filters__head"><h2>Filters</h2><button type="button" className="filters__close" onClick={() => setShowFilters(false)} aria-label="Close filters"><X size={20} /></button></div>
              <fieldset>
                <legend>Budget per person</legend>
                {BUDGETS.map((b) => (
                  <label key={b.key} className="radio"><input type="radio" name="budget" checked={budget === b.key} onChange={() => set("budget", b.key, "any")} /> {b.label}</label>
                ))}
              </fieldset>
              <fieldset>
                <legend>Trip length</legend>
                {LENGTHS.map((l) => (
                  <label key={l.key} className="radio"><input type="radio" name="len" checked={len === l.key} onChange={() => set("len", l.key, "any")} /> {l.label}</label>
                ))}
              </fieldset>
              <div className="filters__help">
                <strong>Can't find it?</strong>
                <p>We plan trips to 250+ places. Tell us where — we'll build it.</p>
                <Link to={`/plan-my-trip${q ? `?dest=${encodeURIComponent(q)}` : ""}`} className="btn btn--primary btn--sm">Plan a custom trip</Link>
              </div>
              <button type="button" className="btn btn--primary filters__apply" onClick={() => setShowFilters(false)}>Show {list.length} holidays</button>
            </aside>

            <div className="list-main">
              <div className="list-bar">
                <button type="button" className="btn btn--ghost btn--sm list-bar__filters" onClick={() => setShowFilters(true)}><SlidersHorizontal size={16} /> Filters</button>
                <span className="list-bar__count"><strong>{list.length}</strong> {list.length === 1 ? "holiday" : "holidays"}</span>
                {active.map((a) => <button key={a.k} type="button" className="pill" onClick={() => set(a.k, "", "")}>{a.label} <X size={13} /></button>)}
                <label className="list-bar__sort">
                  <span>Sort</span>
                  <select value={sort} onChange={(e) => set("sort", e.target.value, "popular")}>{SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
                </label>
              </div>

              {list.length ? (
                <ul className="card-grid">
                  {list.map((p, i) => (
                    <li key={p.slug} className={i === 5 ? "card-grid__with-cta" : undefined}>
                      <PackageCard p={p} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-state empty-state--card">
                  <h2 className="h3">No ready-made trip matches — yet.</h2>
                  <p>That's what we're here for. Tell us what you'd like and an expert will build it for you.</p>
                  <div className="empty-state__form"><LeadForm destination={q} compact source="Holidays — no results" /></div>
                </div>
              )}

              {list.length > 0 && (
                <div className="inline-cta">
                  <div>
                    <h2 className="h3">Want something a little different?</h2>
                    <p>Different dates, better hotels, more days? Every trip here can be changed — or we'll make one from scratch.</p>
                  </div>
                  <Link to={`/plan-my-trip${q ? `?dest=${encodeURIComponent(q)}` : ""}`} className="btn btn--accent">Plan my custom trip</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {showFilters && <button type="button" className="nav-scrim" aria-label="Close filters" onClick={() => setShowFilters(false)} />}
    </>
  );
}
