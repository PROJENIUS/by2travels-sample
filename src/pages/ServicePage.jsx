import { Link } from "react-router-dom";
import { CircleCheck, Stamp, Briefcase, Gem, Phone } from "lucide-react";
import { VISAS, SITE, waLink } from "../data.js";
import { LeadForm, SectionHead } from "../components/Blocks.jsx";
import { WhatsAppIcon } from "../components/Contact.jsx";

const PAGES = {
  visa: {
    icon: Stamp,
    eyebrow: "Visa assistance",
    title: "Visas handled by people who do this every day.",
    lead: "Schengen, USA, UK, Australia, Dubai and South-East Asia — we check your documents, fill the forms, book the appointment and track it to the end.",
    image: "/img/pkg/dubai.jpeg",
    cards: VISAS,
    points: ["Document checklist made for your visa type", "Form filling and appointment booking", "Insurance, forex and bookings for your file", "Updates on WhatsApp until your visa arrives"],
    dest: "Visa assistance",
  },
  corporate: {
    icon: Briefcase,
    eyebrow: "Corporate & MICE",
    title: "Team offsites, incentive trips and conferences — done right.",
    lead: "From a 20-person sales incentive in Vietnam to a company conference in Goa, we handle flights, stays, venues, gala dinners and every transfer.",
    image: "/img/pkg/trio.webp",
    cards: [
      { title: "Incentive trips", text: "Reward your best teams with a trip they'll talk about all year." },
      { title: "Meetings & conferences", text: "Venues, AV, stays and transfers for every delegate." },
      { title: "Team offsites", text: "Resorts, activities and team-building close to home or abroad." },
      { title: "Events & exhibitions", text: "Group travel and accommodation for trade shows anywhere." },
    ],
    points: ["One account manager for the whole event", "Group fares and hotel blocks", "GST invoices for your accounts team", "On-ground support during the trip"],
    note: "Trusted by teams at Shriram Finance, Nu-Tech, Adtran and Altis Pharma.",
    dest: "Corporate / MICE trip",
  },
  weddings: {
    icon: Gem,
    eyebrow: "Destination weddings",
    title: "Your wedding by the sea, or in a royal palace.",
    lead: "Beach weddings and palace celebrations with guest travel, stays, décor partners and every ceremony planned to the minute.",
    image: "/img/pkg/rajasthan.webp",
    cards: [
      { title: "Beach weddings", text: "Goa, Andaman, Kerala and island resorts abroad." },
      { title: "Royal palace weddings", text: "Heritage palaces and forts in Rajasthan." },
      { title: "Guest travel", text: "Flights, transfers and rooms for every guest." },
      { title: "Honeymoon after", text: "A honeymoon planned right after the big day." },
    ],
    points: ["Venue shortlists for your guest count", "Guest travel and room blocks", "Ceremony-day coordination", "One planner from enquiry to farewell"],
    dest: "Destination wedding",
  },
};

export default function ServicePage({ kind }) {
  const c = PAGES[kind];
  const Icon = c.icon;
  return (
    <>
      <section className="service-hero" style={{ "--bg": `url(${c.image})` }}>
        <div className="wrap service-hero__inner">
          <div>
            <nav className="crumbs crumbs--light" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>{c.eyebrow}</span></nav>
            <span className="eyebrow eyebrow--light"><Icon size={15} /> {c.eyebrow}</span>
            <h1 className="h1">{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="ticks ticks--light">{c.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            {c.note && <p className="service-hero__note">{c.note}</p>}
            <div className="service-hero__btns">
              <a className="btn btn--wa" href={waLink(`Hi By2 Travel! I'd like help with: ${c.dest}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> Chat with us</a>
              <a className="btn btn--light" href={SITE.phoneHref}><Phone size={18} /> {SITE.phone}</a>
            </div>
          </div>
          <LeadForm destination={c.dest} title="Get a free quote" source={c.eyebrow} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What we handle" title="Everything, so you don't have to" />
          <div className="visa-grid">
            {c.cards.map((v) => <div key={v.title} className="visa-card"><CircleCheck size={22} className="visa-card__icon" /><h3>{v.title}</h3><p>{v.text}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
