import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Phone, Mail, ShieldCheck, Headphones, ArrowRight } from "lucide-react";
import { SITE, PACKAGES, rupees } from "../data.js";

const INTL = ["Vietnam", "Thailand", "Dubai", "Maldives", "Sri Lanka", "Malaysia", "Singapore"];
const INDIA = ["Kashmir", "Ladakh", "Kerala", "Rajasthan", "Andaman", "Meghalaya", "Uttarakhand"];
const fromPrice = (q) => {
  const list = PACKAGES.filter((p) => `${p.place} ${p.title}`.toLowerCase().includes(q.toLowerCase()));
  return list.length ? Math.min(...list.map((p) => p.price)) : null;
};

export default function Header() {
  const [open, setOpen] = useState(false); // mobile drawer
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaCloseTimer = useRef(null);
  const { pathname, search } = useLocation();

  useEffect(() => { setOpen(false); setMega(false); }, [pathname, search]);
  useEffect(() => () => window.clearTimeout(megaCloseTimer.current), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const place = (q) => (
    <li key={q}>
      <Link to={`/holidays?q=${encodeURIComponent(q)}`}>
        <span>{q}</span>
        {fromPrice(q) && <small>from {rupees(fromPrice(q))}</small>}
      </Link>
    </li>
  );

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar">
        <div className="wrap topbar__inner">
          <span><ShieldCheck size={15} /> IATA certified travel agent · Madurai &amp; Chennai</span>
          <span className="topbar__right">
            <a href={SITE.phoneHref}><Phone size={14} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Mail size={14} /> {SITE.email}</a>
            <span><Headphones size={14} /> 24x7 support</span>
          </span>
        </div>
      </div>

      <div className="wrap navbar">
        <Link to="/" className="brand" aria-label="By2 Travel — home">
          <img src="/img/by2travel-logo.webp" alt="By2 Travel — Travel now, pay later · IATA certified travel agent" width="2499" height="598" />
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          <div className={`nav__item nav__item--mega ${mega ? "is-open" : ""}`} onMouseEnter={() => { window.clearTimeout(megaCloseTimer.current); setMega(true); }} onMouseLeave={() => { megaCloseTimer.current = window.setTimeout(() => setMega(false), 260); }}>
            <button type="button" className="nav__link" aria-expanded={mega} onClick={() => { window.clearTimeout(megaCloseTimer.current); setMega((m) => !m); }}>
              Holidays <ChevronDown size={15} />
            </button>
            <div className="mega" hidden={!mega && !open} onMouseEnter={() => window.clearTimeout(megaCloseTimer.current)}>
              <div className="mega__col">
                <h3>International</h3>
                <ul>{INTL.map(place)}</ul>
              </div>
              <div className="mega__col">
                <h3>India</h3>
                <ul>{INDIA.map(place)}</ul>
              </div>
              <div className="mega__col">
                <h3>Travel your way</h3>
                <ul className="mega__plain">
                  <li><Link to="/holidays?type=fixed">Group departures</Link></li>
                  <li><Link to="/holidays?type=honeymoon">Honeymoon</Link></li>
                  <li><Link to="/holidays?type=south">South India specials</Link></li>
                  <li><Link to="/holidays?budget=25">Holidays under ₹25,000</Link></li>
                  <li><Link to="/weddings">Destination weddings</Link></li>
                </ul>
              </div>
              <Link to="/plan-my-trip" className="mega__promo">
                <img src="/img/slider1.webp" alt="" loading="lazy" />
                <span>
                  <strong>Can't decide?</strong>
                  Tell us your dates and budget — an expert plans it for you.
                  <em>Plan my trip <ArrowRight size={15} /></em>
                </span>
              </Link>
            </div>
          </div>
          <NavLink className={() => `nav__link ${pathname === "/holidays" && new URLSearchParams(search).get("type") === "fixed" ? "active" : ""}`} to="/holidays?type=fixed">Group departures</NavLink>
          <NavLink className={() => `nav__link ${pathname === "/holidays" && new URLSearchParams(search).get("type") === "honeymoon" ? "active" : ""}`} to="/holidays?type=honeymoon">Honeymoon</NavLink>
          <NavLink className="nav__link" to="/visa">Visa</NavLink>
          <NavLink className="nav__link" to="/corporate">Corporate &amp; MICE</NavLink>
          <NavLink className="nav__link" to="/about">About</NavLink>
          <Link to="/plan-my-trip" className="btn btn--primary nav__drawer-cta">Plan my trip</Link>
        </nav>

        <div className="navbar__actions">
          <a className="navbar__call" href={SITE.phoneHref}>
            <Phone size={18} />
            <span><small>Talk to an expert</small>{SITE.phone}</span>
          </a>
          <Link to="/plan-my-trip" className="btn btn--primary">Plan my trip</Link>
          <button type="button" className="navbar__burger" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && <button type="button" className="nav-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
