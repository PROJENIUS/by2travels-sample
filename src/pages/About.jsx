import { Link } from "react-router-dom";
import { ShieldCheck, HeartHandshake, Utensils, Headphones } from "lucide-react";
import { STATS } from "../data.js";
import { SectionHead, Reviews } from "../components/Blocks.jsx";

const JOURNEY = [
  { value: "15K+", label: "Travellers" },
  { value: "100+", label: "International tours" },
  { value: "600+", label: "Domestic tours" },
  { value: "500+", label: "Partner hotels" },
  { value: "10K+", label: "Visas processed" },
];

export default function About() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="wrap about-hero">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>About</span></nav>
            <span className="eyebrow">About By2 Travel</span>
            <h1 className="h1">A Madurai travel family, planning journeys for 20+ years.</h1>
            <p className="lead">By2 Travel is an IATA-certified travel company with offices in Madurai and Chennai. We plan domestic and international holidays, group tours, corporate travel, visas and destination weddings — always with a real person at the other end of the phone.</p>
            <Link to="/plan-my-trip" className="btn btn--primary">Plan a trip with us</Link>
          </div>
          <img src="/img/slider1.webp" alt="A By2 Travel holiday" className="about-hero__img" />
        </div>
      </section>
      <section className="section section--navy">
        <div className="wrap">
          <SectionHead light center eyebrow="Our journey so far" title="Numbers we're proud of" />
          <div className="journey">{JOURNEY.map((j) => <div key={j.label}><strong>{j.value}</strong><span>{j.label}</span></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow="What we believe" title="How we look after you" />
          <div className="why__grid why__grid--4">
            {[
              { icon: HeartHandshake, title: "One person, whole trip", text: "Your planner stays with you from the first call until you're home." },
              { icon: ShieldCheck, title: "Certified & approved", text: "IATA certified and government approved, with secure payments and receipts." },
              { icon: Utensils, title: "Food you love", text: "South Indian food on group tours, and vegetarian options everywhere." },
              { icon: Headphones, title: "Always reachable", text: "24x7 support on phone and WhatsApp while you travel." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="why__card"><span className="why__icon"><Icon size={24} /></span><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
          <div className="stats stats--row">{STATS.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap">
          <SectionHead eyebrow="Traveller stories" title="What our travellers say" />
          <Reviews />
        </div>
      </section>
    </>
  );
}
