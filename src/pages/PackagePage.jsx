import { useParams, Link, Navigate } from "react-router-dom";
import { MapPin, Moon, Hotel, Plane, Utensils, Car, Headphones, CalendarDays, CircleCheck, CircleX, Heart, Share2, ShieldCheck, Phone, BadgePercent, Users } from "lucide-react";
import { PACKAGES, SITE, rupees, fmtDate, waLink } from "../data.js";
import { PackageCard, Rail, LeadForm, SectionHead, Faq, useWishlist, emiFrom } from "../components/Blocks.jsx";
import { WhatsAppIcon } from "../components/Contact.jsx";

const TYPE_LABEL = { intl: "International", india: "India", south: "South India", honeymoon: "Honeymoon" };

export default function PackagePage() {
  const { slug } = useParams();
  const p = PACKAGES.find((x) => x.slug === slug);
  const wish = useWishlist();
  if (!p) return <Navigate to="/holidays" replace />;
  const saved = wish.has(p.slug);
  const similar = PACKAGES.filter((x) => x.slug !== p.slug && (x.place === p.place || x.type === p.type)).slice(0, 8);

  const included = [
    `${p.nights} nights in handpicked ${p.hotel}★ hotels`,
    `${p.meals} every day`,
    "Private AC vehicle for transfers and sightseeing — driver allowance, tolls and parking included",
    "Airport pickup and drop",
    "Sightseeing as per your day-by-day plan",
    "Dedicated trip manager on phone & WhatsApp, 24x7",
    ...(p.flights ? ["Return flights"] : []),
  ];
  const excluded = [
    ...(p.flights ? [] : ["Flights (we book them at the best fares on request)"]),
    "Visa fees, if needed (we handle the paperwork)",
    "Travel insurance (available on request)",
    "Personal expenses, tips and optional activities",
  ];
  const share = () => {
    const url = window.location.href;
    if (navigator.share) navigator.share({ title: p.title, url }).catch(() => {});
    else window.open(waLink(`Look at this holiday: ${p.title} — ${url}`), "_blank", "noopener");
  };

  return (
    <>
      <section className="pkg-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/holidays">Holidays</Link> / <span>{p.place}</span></nav>
          <div className="pkg-hero__head">
            <div>
              <span className="eyebrow">{TYPE_LABEL[p.type]}{p.fixed ? " · Group departure" : ""}</span>
              <h1 className="h1">{p.title}</h1>
              <ul className="pkg-hero__facts">
                <li><MapPin size={16} /> {p.place}</li>
                <li><Moon size={16} /> {p.nights} nights / {p.nights + 1} days</li>
                <li><Hotel size={16} /> {p.hotel}★ hotels</li>
                <li><Plane size={16} /> {p.flights ? "Flights included" : "Flights not included"}</li>
              </ul>
            </div>
            <div className="pkg-hero__actions">
              <button type="button" className={`btn btn--ghost btn--sm ${saved ? "is-saved" : ""}`} onClick={() => wish.toggle(p.slug)}><Heart size={16} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}</button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={share}><Share2 size={16} /> Share</button>
            </div>
          </div>
          <div className="pkg-hero__img"><img src={p.image} alt={p.title} /></div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap pkg-layout">
          <div className="pkg-main">
            <div className="pkg-facts">
              <div><Moon size={22} /><strong>{p.nights}N / {p.nights + 1}D</strong><span>Duration</span></div>
              <div><Hotel size={22} /><strong>{p.hotel}★ stays</strong><span>Hotels</span></div>
              <div><Utensils size={22} /><strong>{p.meals}</strong><span>Meals</span></div>
              <div><Car size={22} /><strong>Private cab</strong><span>Transfers</span></div>
            </div>

            <div className="pkg-block">
              <h2 className="h3">About this holiday</h2>
              <p>{p.title} is one of our most-asked-for {TYPE_LABEL[p.type].toLowerCase()} trips. It's a {p.nights}-night plan with comfortable {p.hotel}★ stays, {p.meals.toLowerCase()} and a private vehicle for every transfer and sightseeing day — so you see more and wait less.</p>
              <p>Nothing here is fixed in stone: your By2 expert can add a night, upgrade the hotel, add a special dinner or change the order of the days. You'll get the full day-by-day plan before you pay.</p>
            </div>

            {p.fixed && (
              <div className="pkg-block">
                <h2 className="h3">Group departure dates</h2>
                <ul className="pkg-dates">
                  {p.fixed.map((d) => (
                    <li key={d}>
                      <CalendarDays size={20} />
                      <span><strong>{fmtDate(d)}</strong><small>{p.nights}N / {p.nights + 1}D · tour escort · from {rupees(p.price)}</small></span>
                      <a className="btn btn--primary btn--sm" href={waLink(`Hi By2 Travel! I'd like to reserve seats on "${p.title}" departing ${fmtDate(d)}.`)} target="_blank" rel="noopener noreferrer">Reserve</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pkg-block pkg-incl">
              <div>
                <h2 className="h3">What's included</h2>
                <ul>{included.map((t) => <li key={t}><CircleCheck size={18} className="ok" /> {t}</li>)}</ul>
              </div>
              <div>
                <h2 className="h3">Not included</h2>
                <ul>{excluded.map((t) => <li key={t}><CircleX size={18} className="no" /> {t}</li>)}</ul>
              </div>
            </div>

            <div className="pkg-block pkg-plan">
              <div>
                <h2 className="h3">Your day-by-day plan</h2>
                <p>Every family travels differently, so we share the detailed itinerary after a quick chat — with hotel names, timings and what each day looks like.</p>
              </div>
              <a className="btn btn--wa" href={waLink(`Hi By2 Travel! Please send me the day-by-day itinerary for "${p.title}".`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> Get the itinerary on WhatsApp</a>
            </div>

            <div className="pkg-block">
              <h2 className="h3">Good to know</h2>
              <Faq items={[
                ["Is the price per person?", `Yes — ${rupees(p.price)} is the starting price per person on twin sharing. Your expert confirms the final price for your dates, hotels and number of travellers.`],
                ["Can I pay in EMI?", `Yes. With zero down payment, this trip can be from about ${rupees(emiFrom(p.price))} a month over 6 months, subject to approval.`],
                ["What's the cancellation policy?", "Free cancellation options are available up to 7 days before departure. The detailed refund steps come with your booking receipt."],
                ["Can you add flights from Madurai or Chennai?", "Yes. We find the best fares from Madurai, Chennai or any city you like, and add them to your plan."],
              ]} />
            </div>
          </div>

          <aside className="pkg-side" id="quote">
            <div className="price-card">
              <div className="price-card__top">
                <small>Starting from</small>
                <strong>{rupees(p.price)}</strong>
                <span>per person, twin sharing</span>
              </div>
              <p className="price-card__emi"><BadgePercent size={17} /> Or <strong>{rupees(emiFrom(p.price))}/month</strong> with zero-down EMI</p>
              <LeadForm destination={p.title} compact title="Get your free quote" source={`Package — ${p.title}`} />
              <div className="price-card__alt">
                <a href={SITE.phoneHref}><Phone size={16} /> {SITE.phone}</a>
                <a href={waLink(`Hi By2 Travel! I have a question about "${p.title}".`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17} /> WhatsApp</a>
              </div>
            </div>
            <ul className="side-trust">
              <li><ShieldCheck size={18} /> IATA certified · Govt. approved</li>
              <li><Headphones size={18} /> 24x7 trip manager</li>
              <li><Users size={18} /> 15,000+ happy travellers</li>
            </ul>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section section--sand">
          <div className="wrap">
            <SectionHead eyebrow="You may also like" title="Similar holidays" />
            <Rail label="holidays">{similar.map((x) => <li key={x.slug} className="rail__item"><PackageCard p={x} /></li>)}</Rail>
          </div>
        </section>
      )}

      <div className="pkg-mobile-bar">
        <span><small>from</small><strong>{rupees(p.price)}</strong><small>/person</small></span>
        <span className="pkg-mobile-bar__acts">
          <a href={SITE.phoneHref} className="pkg-mobile-bar__icon" aria-label="Call us"><Phone size={19} /></a>
          <a href={waLink(`Hi By2 Travel, I'm interested in ${p.title}.`)} target="_blank" rel="noopener noreferrer" className="pkg-mobile-bar__icon pkg-mobile-bar__icon--wa" aria-label="WhatsApp us"><WhatsAppIcon size={21} /></a>
          <a href="#quote" className="btn btn--accent">Get quote</a>
        </span>
      </div>
    </>
  );
}
