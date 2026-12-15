import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Moon, Hotel, Plane, CalendarDays, ChevronLeft, ChevronRight, ChevronDown, Quote, ArrowRight, CircleCheck, Lock, MapPin, Users, Wallet, User, Phone } from "lucide-react";
import { rupees, waLink, fmtDate, REVIEWS, FAQS, BUDGETS, PACKAGES } from "../data.js";

const PLACES = [...new Set(PACKAGES.map((p) => p.place)), "Bali", "Bhutan", "Europe", "Not sure yet"];
import { WhatsAppIcon } from "./Contact.jsx";

/* ---------------- section heading ---------------- */
export function SectionHead({ eyebrow, title, text, action, center = false, light = false }) {
  return (
    <div className={`section-head ${center ? "section-head--center" : ""} ${light ? "section-head--light" : ""}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2">{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------------- wishlist (saved in this browser) ---------------- */
const KEY = "by2-wishlist";
export function useWishlist() {
  const [list, setList] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });
  useEffect(() => {
    const sync = () => { try { setList(JSON.parse(localStorage.getItem(KEY)) || []); } catch { /* ignore */ } };
    window.addEventListener("by2-wishlist", sync);
    return () => window.removeEventListener("by2-wishlist", sync);
  }, []);
  const toggle = (slug) => {
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    setList(next);
    window.dispatchEvent(new Event("by2-wishlist"));
  };
  return { list, toggle, has: (slug) => list.includes(slug) };
}

export const emiFrom = (price) => Math.ceil(price / 6 / 100) * 100;

/* ---------------- package card ---------------- */
export function PackageCard({ p }) {
  const wish = useWishlist();
  const saved = wish.has(p.slug);
  const next = p.fixed?.[0];
  return (
    <article className="pcard">
      <Link to={`/holidays/${p.slug}`} className="pcard__media" aria-label={p.title}>
        <img src={p.image} alt="" loading="lazy" />
        <span className="pcard__badges">
          {next && <span className="badge badge--date"><CalendarDays size={13} /> Departs {fmtDate(next)}</span>}
          {p.best && <span className="badge badge--best">Best seller</span>}
        </span>
      </Link>
      <button type="button" className={`pcard__heart ${saved ? "is-on" : ""}`} onClick={() => wish.toggle(p.slug)} aria-pressed={saved} aria-label={saved ? "Remove from saved trips" : "Save this trip"}>
        <Heart size={18} fill={saved ? "currentColor" : "none"} />
      </button>
      <div className="pcard__body">
        <span className="pcard__place"><MapPin size={13} /> {p.place}</span>
        <h3 className="pcard__title"><Link to={`/holidays/${p.slug}`}>{p.title}</Link></h3>
        <ul className="pcard__meta">
          <li><Moon size={14} /> {p.nights}N / {p.nights + 1}D</li>
          <li><Hotel size={14} /> {p.hotel}★ stay</li>
          <li><Plane size={14} /> {p.flights ? "Flights incl." : "Flights extra"}</li>
        </ul>
        <div className="pcard__foot">
          <div className="pcard__price">
            <small>from</small>
            <strong>{rupees(p.price)}</strong>
            <small>per person</small>
            <small className="pcard__emi">or {rupees(emiFrom(p.price))}/mo EMI</small>
          </div>
          <div className="pcard__btns">
            <a className="icon-btn icon-btn--wa" href={waLink(`Hi By2 Travel! I'm interested in "${p.title}" (from ${rupees(p.price)}/person). Please share the details.`)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${p.title} on WhatsApp`}>
              <WhatsAppIcon size={19} />
            </a>
            <Link to={`/holidays/${p.slug}`} className="btn btn--primary btn--sm">View trip</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------------- horizontal carousel with arrows ---------------- */
export function Rail({ children, label }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [children]);
  const go = (d) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <div className="rail">
      <button type="button" className="rail__btn rail__btn--prev" onClick={() => go(-1)} disabled={edge.start} aria-label={`Previous ${label}`}><ChevronLeft size={22} /></button>
      <ul className="rail__track" ref={ref} onScroll={update}>{children}</ul>
      <button type="button" className="rail__btn rail__btn--next" onClick={() => go(1)} disabled={edge.end} aria-label={`Next ${label}`}><ChevronRight size={22} /></button>
    </div>
  );
}

/* ---------------- lead form: 3 short steps → WhatsApp ---------------- */
const WHO = ["Couple", "Family with kids", "Friends", "Solo", "Group (6+)", "Corporate team"];
const months = () => {
  const out = ["I'm flexible"];
  const d = new Date();
  for (let i = 0; i < 12; i += 1) {
    const m = new Date(d.getFullYear(), d.getMonth() + i, 1);
    out.push(m.toLocaleDateString("en-IN", { month: "long", year: "numeric" }));
  }
  return out;
};
const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

export function LeadForm({ destination = "", title = "Get a free custom quote", compact = false, source = "website" }) {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ dest: destination, month: "I'm flexible", who: "Couple", people: 2, budget: "any", name: "", phone: "", notes: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const set = (k, v) => { setF((x) => ({ ...x, [k]: v })); setErr(""); };
  useEffect(() => { if (destination) set("dest", destination); }, [destination]);

  const next = () => {
    if (step === 0 && !f.dest.trim()) return setErr("Where would you like to go? Type a place, or “Not sure yet”.");
    setStep((s) => s + 1);
    return undefined;
  };
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please enter your name.");
    if (!PHONE_RE.test(f.phone.trim())) return setErr("Please enter a valid 10-digit mobile number.");
    const budget = BUDGETS.find((b) => b.key === f.budget)?.label || "Any budget";
    const msg = [
      "Hi By2 Travel! Please plan a holiday for me.",
      `Destination: ${f.dest}`,
      `When: ${f.month}`,
      `Who: ${f.who} · ${f.people} traveller(s)`,
      `Budget per person: ${budget}`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      f.notes.trim() ? `Notes: ${f.notes.trim()}` : "",
      `(Sent from: ${source})`,
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    setDone(true);
    return undefined;
  };

  if (done) {
    return (
      <div className={`leadbox lead--done ${compact ? "lead--compact" : ""}`}>
        <CircleCheck size={44} className="lead__ok" />
        <h3>Thank you, {f.name.split(" ")[0]}!</h3>
        <p>Your trip details are ready in WhatsApp — just press send. A By2 holiday expert will call you on <strong>{f.phone}</strong> with a plan and price.</p>
        <button type="button" className="btn btn--ghost" onClick={() => { setDone(false); setStep(0); }}>Plan another trip</button>
      </div>
    );
  }

  const steps = ["Trip", "Travellers", "Contact"];
  return (
    <form className={`leadbox ${compact ? "lead--compact" : ""}`} onSubmit={submit} noValidate>
      <div className="lead__head">
        <h3>{title}</h3>
        <ol className="lead__steps" aria-label={`Step ${step + 1} of 3`}>
          {steps.map((s, i) => <li key={s} className={i === step ? "is-on" : i < step ? "is-done" : ""}><span>{i + 1}</span>{s}</li>)}
        </ol>
      </div>

      {step === 0 && (
        <div className="lead__fields">
          <label className="field">
            <span><MapPin size={15} /> Where do you want to go?</span>
            <input value={f.dest} onChange={(e) => set("dest", e.target.value)} placeholder="e.g. Vietnam, Kashmir, Maldives…" list="dest-list" autoComplete="off" />
            <datalist id="dest-list">{PLACES.map((p) => <option key={p} value={p} />)}</datalist>
          </label>
          <label className="field">
            <span><CalendarDays size={15} /> When?</span>
            <select value={f.month} onChange={(e) => set("month", e.target.value)}>{months().map((m) => <option key={m}>{m}</option>)}</select>
          </label>
        </div>
      )}
      {step === 1 && (
        <div className="lead__fields">
          <div className="field">
            <span><Users size={15} /> Who's travelling?</span>
            <div className="chips">
              {WHO.map((w) => <button type="button" key={w} className={`chip ${f.who === w ? "is-on" : ""}`} onClick={() => set("who", w)}>{w}</button>)}
            </div>
          </div>
          <div className="lead__row">
            <label className="field">
              <span>Travellers</span>
              <div className="stepper">
                <button type="button" onClick={() => set("people", Math.max(1, f.people - 1))} aria-label="Fewer travellers">−</button>
                <output>{f.people}</output>
                <button type="button" onClick={() => set("people", Math.min(99, f.people + 1))} aria-label="More travellers">+</button>
              </div>
            </label>
            <label className="field">
              <span><Wallet size={15} /> Budget per person</span>
              <select value={f.budget} onChange={(e) => set("budget", e.target.value)}>{BUDGETS.map((b) => <option key={b.key} value={b.key}>{b.label}</option>)}</select>
            </label>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="lead__fields">
          <div className="lead__row">
            <label className="field">
              <span><User size={15} /> Your name</span>
              <input value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Full name" autoComplete="name" />
            </label>
            <label className="field">
              <span><Phone size={15} /> Mobile / WhatsApp</span>
              <input value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="98765 43210" inputMode="tel" autoComplete="tel" />
            </label>
          </div>
          {!compact && (
            <label className="field">
              <span>Anything else? <em>(optional)</em></span>
              <textarea rows={2} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Honeymoon, vegetarian food, senior citizens, a birthday on the trip…" />
            </label>
          )}
        </div>
      )}

      {err && <p className="lead__err" role="alert">{err}</p>}
      <div className="lead__nav">
        {step > 0 && <button type="button" className="btn btn--ghost" onClick={() => setStep((s) => s - 1)}>Back</button>}
        {step < 2
          ? <button type="button" className="btn btn--primary btn--grow" onClick={next}>Continue <ArrowRight size={17} /></button>
          : <button type="submit" className="btn btn--accent btn--grow">Get my free quote <ArrowRight size={17} /></button>}
      </div>
      <p className="lead__note"><Lock size={13} /> No spam. One expert calls you — that's it.</p>
    </form>
  );
}

/* ---------------- EMI calculator ---------------- */
export function EmiCalculator() {
  const [amount, setAmount] = useState(60000);
  const [months, setMonths] = useState(6);
  const per = Math.ceil(amount / months);
  return (
    <div className="emi">
      <div className="emi__controls">
        <label className="field">
          <span>Trip cost <strong>{rupees(amount)}</strong></span>
          <input type="range" min="10000" max="300000" step="5000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} aria-label="Trip cost" />
          <small className="emi__scale"><span>₹10K</span><span>₹3L</span></small>
        </label>
        <div className="field">
          <span>Pay over</span>
          <div className="chips">
            {[3, 6, 9, 12].map((m) => <button type="button" key={m} className={`chip ${months === m ? "is-on" : ""}`} onClick={() => setMonths(m)}>{m} months</button>)}
          </div>
        </div>
      </div>
      <div className="emi__result">
        <small>Your monthly payment</small>
        <strong>{rupees(per)}<span>/month</span></strong>
        <ul>
          <li><CircleCheck size={16} /> Zero down payment</li>
          <li><CircleCheck size={16} /> 0% interest on partner plans*</li>
          <li><CircleCheck size={16} /> Book now, travel on your dates</li>
        </ul>
        <a className="btn btn--accent" href={waLink(`Hi By2 Travel! I'd like to book a holiday of about ${rupees(amount)} on EMI over ${months} months (${rupees(per)}/month). Please guide me.`)} target="_blank" rel="noopener noreferrer">Check my EMI eligibility</a>
        <p className="emi__fine">*EMI subject to approval by our finance partners. Final terms are shared before you pay.</p>
      </div>
    </div>
  );
}

/* ---------------- reviews ---------------- */
export function Reviews() {
  return (
    <Rail label="reviews">
      {REVIEWS.map((r) => (
        <li key={r.name} className="review">
          <Quote size={26} className="review__q" />
          <p>{r.text}</p>
          <div className="review__who">
            <span className="review__avatar" aria-hidden="true">{r.name.replace(/^Mr\.\s*/, "").slice(0, 1)}</span>
            <span><strong>{r.name}</strong><small>Trip to {r.trip}</small></span>
          </div>
        </li>
      ))}
    </Rail>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq({ items = FAQS }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq__item ${open === i ? "is-open" : ""}`}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {q} <ChevronDown size={20} />
          </button>
          <div className="faq__a" hidden={open !== i}><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}
