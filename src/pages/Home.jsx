import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Users, Wallet, Search, Star, ShieldCheck, Headphones, BadgePercent, UserRound, Route, FileText, PlaneTakeoff, ArrowRight, Sparkles, Stamp, Utensils, Car, BedDouble, Compass, CircleCheck } from "lucide-react";
import { PACKAGES, DESTINATIONS, TYPES, BUDGETS, STATS, VISAS, SITE, rupees, matchesType, waLink } from "../data.js";
import { SectionHead, PackageCard, Rail, LeadForm, EmiCalculator, Reviews, Faq } from "../components/Blocks.jsx";
import { WhatsAppIcon } from "../components/Contact.jsx";

const QUICK = [
  { label: "Group departures", to: "/holidays?type=fixed" },
  { label: "Honeymoon", to: "/holidays?type=honeymoon" },
  { label: "Under ₹25,000", to: "/holidays?budget=25" },
  { label: "South India", to: "/holidays?type=south" },
  { label: "Flights included", to: "/holidays?q=Dubai" },
];
const HERO_PHRASES = ["made around you.", "your own escape.", "planned with care."];

function Hero() {
  const navigate = useNavigate();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [q, setQ] = useState("");
  const [month, setMonth] = useState("");
  const [who, setWho] = useState("2 adults");
  const [budget, setBudget] = useState("any");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setPhraseIndex((current) => (current + 1) % HERO_PHRASES.length), 3500);
    return () => window.clearInterval(timer);
  }, []);
  const go = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (budget !== "any") p.set("budget", budget);
    navigate(`/holidays${p.toString() ? `?${p}` : ""}`);
  };
  return (
    <section className="hero">
      <video className="hero__video" autoPlay muted loop playsInline poster="/img/slider1.webp" aria-hidden="true">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero__shade" aria-hidden="true" />
      <div className="wrap hero__inner">
        <span className="hero__kicker">Custom domestic &amp; international holidays from Madurai and Chennai</span>
        <h1 className="hero__title" aria-label="Custom holiday packages, made around you"><span>Custom holiday packages,</span><br /><em><span key={phraseIndex} className="hero__typed" style={{ "--phrase-width": `${HERO_PHRASES[phraseIndex].length + 1}ch`, "--phrase-count": HERO_PHRASES[phraseIndex].length }} aria-hidden="true">{HERO_PHRASES[phraseIndex]}</span><span className="hero__caret" aria-hidden="true" /><span className="visually-hidden">made around you.</span></em></h1>
        <p className="hero__lead">Discover a holiday that fits your dates, budget and travel style. Our local experts plan every detail, from handpicked stays to on-trip support, with easy EMI options to help you travel sooner.</p>

        <form className="search" onSubmit={go} role="search">
          <label className="search__seg search__seg--where">
            <span><MapPin size={14} /> Where to?</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Vietnam, Kashmir or Dubai" list="hero-dest" />
            <datalist id="hero-dest">{DESTINATIONS.map((d) => <option key={d.name} value={d.name} />)}</datalist>
          </label>
          <label className="search__seg">
            <span><CalendarDays size={14} /> When</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="">Any month</option>
              {Array.from({ length: 12 }, (_, i) => {
                const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i);
                const t = d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
                return <option key={t}>{t}</option>;
              })}
            </select>
          </label>
          <label className="search__seg">
            <span><Users size={14} /> Travellers</span>
            <select value={who} onChange={(e) => setWho(e.target.value)}>
              {["1 adult", "2 adults", "Family (2+2)", "Friends (4–6)", "Group (6+)"].map((w) => <option key={w}>{w}</option>)}
            </select>
          </label>
          <label className="search__seg">
            <span><Wallet size={14} /> Budget / person</span>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              {BUDGETS.map((b) => <option key={b.key} value={b.key}>{b.label}</option>)}
            </select>
          </label>
          <button type="submit" className="search__go"><Search size={20} /><span>Find holidays</span></button>
        </form>

        <div className="hero__quick">
          <span>Popular:</span>
          {QUICK.map((c) => <Link key={c.label} to={c.to} className="hero__chip">{c.label}</Link>)}
        </div>
      </div>

      <div className="trust">
        <div className="wrap trust__inner">
          <span><Star size={18} fill="currentColor" className="trust__star" /> <strong>4.9/5</strong> traveller rating</span>
          <span><ShieldCheck size={18} /> <strong>IATA certified</strong> · Govt. approved</span>
          <span><BadgePercent size={18} /> <strong>Zero-down EMI</strong> on holidays</span>
          <span><Headphones size={18} /> <strong>24x7</strong> on-trip support</span>
        </div>
      </div>
    </section>
  );
}

function Trending() {
  const [tab, setTab] = useState("all");
  const list = useMemo(() => {
    const l = PACKAGES.filter((p) => matchesType(p, tab));
    return tab === "all" ? [...l].sort((a, b) => Number(Boolean(b.best)) - Number(Boolean(a.best))).slice(0, 10) : l;
  }, [tab]);
  return (
    <section className="section" id="holidays">
      <div className="wrap">
        <SectionHead eyebrow="Handpicked holidays" title="Trips our travellers love right now" text="Every price is per person, with stays, transfers and sightseeing. Change anything you like." action={<Link to={`/holidays${tab !== "all" ? `?type=${tab}` : ""}`} className="link-arrow">See all holidays <ArrowRight size={16} /></Link>} />
        <div className="tabs" role="tablist" aria-label="Holiday type">
          {TYPES.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} className={`tab ${tab === t.key ? "is-on" : ""}`} onClick={() => setTab(t.key)}>{t.label}</button>
          ))}
        </div>
        <Rail label="holidays">
          {list.map((p) => <li key={p.slug} className="rail__item"><PackageCard p={p} /></li>)}
        </Rail>
      </div>
    </section>
  );
}

function SpecialPicks() {
  const picks = PACKAGES.filter((p) => p.best).slice(0, 4);
  return (
    <section className="section offer-section" aria-labelledby="offer-title">
      <div className="wrap">
        <SectionHead eyebrow="The By2 trip edit" title="A little inspiration for your next big escape" text="Traveller favourites, handpicked by our planners. Personalise any trip and ask about easy monthly payments." action={<Link to="/holidays" className="link-arrow">Explore every trip <ArrowRight size={16} /></Link>} />
        <div className="offer-grid">
          {picks.map((p, i) => (
            <Link to={`/holidays/${p.slug}`} className="offer-card" key={p.slug} style={{ "--offer-index": i }}>
              <div className="offer-card__image"><img src={p.image} alt={p.place} loading="lazy" /><span className="offer-card__tag"><Sparkles size={13} /> By2 favourite</span><span className="offer-card__arrow"><ArrowRight size={18} /></span></div>
              <div className="offer-card__body"><small>{p.place} <span>·</span> {p.nights} nights</small><h3>{p.title}</h3><div className="offer-card__foot"><span>Trips from<strong>{rupees(p.price)}<small> / person</small></strong></span><em>EMI from {rupees(Math.ceil(p.price / 6 / 100) * 100)}/mo</em></div></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  const from = (q) => Math.min(...PACKAGES.filter((p) => `${p.place} ${p.title}`.includes(q)).map((p) => p.price));
  const count = (q) => PACKAGES.filter((p) => `${p.place} ${p.title}`.includes(q)).length;
  return (
    <section className="section destinations-spotlight">
      <div className="wrap">
        <SectionHead center eyebrow="Popular destinations" title="Where will you go next?" text="Explore handpicked holiday packages, local highlights and prices for your next getaway." />
        <div className="destinations-grid">
          {DESTINATIONS.slice(0, 4).map((d, i) => (
            <Link key={d.name} to={`/holidays?q=${encodeURIComponent(d.q)}`} className={`dest ${i === 0 ? "dest--big" : ""}`}>
              <img src={d.image} alt={`${d.name} holiday destination`} loading="lazy" />
              <span className="dest__body">
                <small>{d.note}</small>
                <strong>{d.name}</strong>
                <em>{count(d.q)} {count(d.q) === 1 ? "trip" : "trips"} · from {rupees(from(d.q))}</em>
              </span>
            </Link>
          ))}
        </div>
        <Link to="/holidays" className="destinations-more">Explore all holiday destinations <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

const TRIP_STORIES = [
  {
    place: "Vietnam",
    days: "5 nights to discover",
    image: "/img/pkg/vietnam.webp",
    moments: [
      ["Land in Hanoi", "Ease into the old quarter and local flavours."],
      ["Cruise through Ha Long Bay", "Spend a day among limestone islands."],
      ["Make room for your kind of trip", "Add Da Nang or slow down the pace."],
    ],
  },
  {
    place: "Thailand",
    days: "3 nights of city and island life",
    image: "/img/pkg/thailand.webp",
    moments: [
      ["Find your Bangkok rhythm", "Temples, street food and lively neighbourhoods."],
      ["Take the coast at your pace", "Add a beach day or a boat trip from Pattaya."],
      ["Make the days your own", "Mix city time, island views and a little downtime."],
    ],
  },
  {
    place: "Maldives",
    days: "3 nights by the water",
    image: "/img/pkg/maldives.jpg",
    moments: [
      ["Arrive by the lagoon", "Settle into island life and take it slow."],
      ["Choose your kind of blue", "Add a snorkelling, sailing or beach day."],
      ["Keep a day for nothing", "Make the stay, meals and pace your own."],
    ],
  },
  {
    place: "Dubai",
    days: "4 nights of city and desert",
    image: "/img/pkg/dubai.jpeg",
    moments: [
      ["See the city from above", "Take in Dubai’s skyline and waterfront."],
      ["Leave room for the desert", "Choose a desert experience that suits you."],
      ["Add your own finishing touch", "Make time for beaches, markets or Abu Dhabi."],
    ],
  },
];

function TripBuilder() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const trip = TRIP_STORIES[selected];
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setSelected((current) => (current + 1) % TRIP_STORIES.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused]);
  return (
    <section className="trip-builder section" aria-labelledby="trip-builder-title">
      <div className="wrap trip-builder__panel">
        <div className="trip-builder__copy">
          <span className="trip-builder__eyebrow"><Compass size={16} /> Custom holiday planning</span>
          <h2 id="trip-builder-title">A little daydream.<br />A trip that feels like <em>you.</em></h2>
          <p>Choose a destination to explore a sample itinerary. A By2 travel expert can tailor your holiday around your dates, budget and pace.</p>
          <Link to={`/plan-my-trip?dest=${encodeURIComponent(trip.place)}`} className="trip-builder__cta">Create my custom trip <ArrowRight size={18} /></Link>
          <small className="trip-builder__support">Personalised holiday packages from Madurai and Chennai</small>
        </div>
        <div className="trip-story-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
          <div className="trip-story-card__visual" key={`photo-${trip.place}`}>
            <img src={trip.image} alt={`${trip.place} holiday destination`} loading="lazy" />
            <span className="trip-story-card__visual-label">Popular holiday destination</span>
            <span className="trip-story-card__visual-title"><strong>{trip.place}</strong><small>{trip.days}</small></span>
          </div>
          <div className="trip-story-card__tabs" role="group" aria-label="Choose a sample holiday destination">
            {TRIP_STORIES.map((story, i) => <button key={story.place} type="button" aria-pressed={selected === i} className={selected === i ? "is-active" : ""} onClick={() => setSelected(i)}>{story.place}</button>)}
          </div>
          <ol className="trip-story-card__list" aria-live="polite" key={trip.place}>
            {trip.moments.map(([title, detail], i) => (
              <li key={`${trip.place}-${title}`}>
                <span className="trip-story-card__number">0{i + 1}</span>
                <span className="trip-story-card__moment"><strong>{title}</strong><small>{detail}</small></span>
                <CircleCheck size={20} className="trip-story-card__check" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="trip-story-card__note"><Compass size={16} /> Sample itinerary, made flexible for you.</div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: UserRound, title: "A real expert, start to finish", text: "One dedicated planner on call and WhatsApp — never a chatbot." },
    { icon: Route, title: "100% made for you", text: "Change hotels, dates, food and activities until it feels right." },
    { icon: BadgePercent, title: "Travel now, pay later", text: "Zero down payment and easy monthly EMIs on your holiday." },
    { icon: Stamp, title: "Visa & documents sorted", text: "Tourist, business and student visas handled end to end." },
  ];
  return (
    <section className="section">
      <div className="wrap why">
        <div className="why__intro">
          <span className="eyebrow">Why By2 Travel</span>
          <h2 className="h2">Twenty years of getting the little things right.</h2>
          <p className="lead">We're a Madurai team that plans every trip like it's our own family's — from the airport pickup to South Indian food on group tours.</p>
          <div className="stats">
            {STATS.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </div>
        <div className="why__grid">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="why__card">
              <span className="why__icon"><Icon size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Departures() {
  const rows = PACKAGES.filter((p) => p.fixed).flatMap((p) => p.fixed.map((d) => ({ ...p, date: d }))).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  return (
    <section className="section section--navy">
      <div className="wrap">
        <SectionHead light eyebrow="Fixed departures" title="Join a group tour — the dates are set, the fun is shared" text="Guaranteed departures with a tour escort, 3★ stays and South Indian food on the way." action={<Link to="/holidays?type=fixed" className="link-arrow link-arrow--light">All group tours <ArrowRight size={16} /></Link>} />
        <ul className="departures">
          {rows.map((r) => {
            const d = new Date(`${r.date}T00:00:00`);
            return (
              <li key={`${r.slug}-${r.date}`} className="dep">
                <span className="dep__date"><strong>{d.getDate()}</strong>{d.toLocaleDateString("en-IN", { month: "short" })}<small>{d.getFullYear()}</small></span>
                <span className="dep__info">
                  <strong>{r.title}</strong>
                  <small>{r.nights}N / {r.nights + 1}D · {r.meals} · {r.flights ? "Flights included" : "Flights extra"}</small>
                </span>
                <span className="dep__price"><small>from</small>{rupees(r.price)}</span>
                <Link to={`/holidays/${r.slug}`} className="btn btn--accent btn--sm">Reserve seats</Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: MapPin, title: "Share your idea", text: "Pick a holiday or tell us a place, dates and budget." },
    { icon: FileText, title: "Get your plan", text: "Your expert sends a day-by-day plan and a clear price." },
    { icon: BadgePercent, title: "Book your way", text: "Pay by UPI, card, net banking or zero-down EMI." },
    { icon: PlaneTakeoff, title: "Travel stress-free", text: "Your trip manager is on WhatsApp the whole way." },
  ];
  return (
    <section className="section section--sand">
      <div className="wrap">
        <SectionHead center eyebrow="How it works" title="From “where shall we go?” to wheels up in 4 steps" />
        <ol className="steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="steps__icon"><Icon size={24} /><em>{i + 1}</em></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <ul className="included">
          <li><BedDouble size={18} /> Handpicked 3★–5★ stays</li>
          <li><Car size={18} /> Private AC cab, tolls &amp; parking</li>
          <li><Utensils size={18} /> Daily breakfast</li>
          <li><Headphones size={18} /> 24x7 trip manager</li>
        </ul>
      </div>
    </section>
  );
}

function PlanBand() {
  return (
    <section className="section plan-band" id="plan">
      <div className="wrap plan-band__inner">
        <div className="plan-band__text">
          <span className="eyebrow">Free trip planning</span>
          <h2 className="h2">Not sure where to go? Let's plan it together.</h2>
          <p className="lead">Answer three quick questions. A holiday expert calls you back with ideas, a day-by-day plan and a price — free, with no obligation.</p>
          <ul className="ticks">
            <li>Personal plan for your dates and budget</li>
            <li>Best fares from our airline and hotel partners</li>
            <li>Change anything before you pay</li>
          </ul>
          <div className="plan-band__contact">
            <a href={SITE.phoneHref} className="plan-band__call"><span>Prefer to talk?</span><strong>{SITE.phone}</strong></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa"><WhatsAppIcon size={20} /> Chat on WhatsApp</a>
          </div>
        </div>
        <LeadForm source="Home — plan band" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Destinations />
      <TripBuilder />
      <SpecialPicks />
      <Trending />
      <Why />
      <Departures />
      <HowItWorks />
      <PlanBand />
      <section className="section" id="emi">
        <div className="wrap">
          <SectionHead eyebrow="Travel now, pay later" title="Your dream trip, in easy monthly payments" text="Move the slider to see what your holiday costs per month." />
          <EmiCalculator />
        </div>
      </section>
      <section className="section section--sand" id="reviews">
        <div className="wrap">
          <SectionHead eyebrow="Traveller stories" title="15,000+ happy travellers, in their own words" action={<a className="link-arrow" href={SITE.social.youtube} target="_blank" rel="noopener noreferrer">Watch video stories <ArrowRight size={16} /></a>} />
          <Reviews />
        </div>
      </section>
      <section className="section">
        <div className="wrap visa-band">
          <SectionHead eyebrow="Visa assistance" title="Visas without the headache" text="We check your documents, book appointments and track your application." action={<Link to="/visa" className="btn btn--primary">Apply for a visa</Link>} />
          <div className="visa-grid">
            {VISAS.map((v) => <div key={v.title} className="visa-card"><h3>{v.title}</h3><p>{v.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section section--sand" id="faq">
        <div className="wrap faq-wrap">
          <SectionHead eyebrow="Good to know" title="Questions travellers ask us" text={<>Still unsure? <a href={waLink("Hi By2 Travel! I have a question about a holiday.")} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a> — we reply fast.</>} />
          <Faq />
        </div>
      </section>
    </>
  );
}

