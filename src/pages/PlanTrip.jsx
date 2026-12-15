import { useSearchParams, Link } from "react-router-dom";
import { Phone, Clock, UserRound, FileText, BadgePercent } from "lucide-react";
import { SITE, waLink } from "../data.js";
import { LeadForm } from "../components/Blocks.jsx";
import { WhatsAppIcon } from "../components/Contact.jsx";

export default function PlanTrip() {
  const [params] = useSearchParams();
  const dest = params.get("dest") || "";
  return (
    <section className="plan-page">
      <div className="wrap plan-page__inner">
        <div className="plan-page__text">
          <nav className="crumbs crumbs--light" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Plan my trip</span></nav>
          <span className="eyebrow eyebrow--light">Free custom trip planning</span>
          <h1 className="h1">Tell us your dream trip.<br />We'll plan every detail.</h1>
          <p className="lead">Three quick questions — then a real By2 holiday expert calls you with a plan and price made for you.</p>
          <ol className="plan-steps">
            <li><UserRound size={20} /><span><strong>You talk to one expert</strong>Not a call centre, not a bot — one planner for your whole trip.</span></li>
            <li><FileText size={20} /><span><strong>You get a day-by-day plan</strong>Hotels, timings and a clear price — change anything you like.</span></li>
            <li><BadgePercent size={20} /><span><strong>You book your way</strong>UPI, card, net banking or zero-down EMI.</span></li>
          </ol>
          <div className="plan-page__contact">
            <a href={SITE.phoneHref}><Phone size={18} /> {SITE.phone}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={19} /> WhatsApp</a>
            <span><Clock size={18} /> 24x7 support</span>
          </div>
        </div>
        <LeadForm destination={dest} title="Plan my trip" source="Plan my trip page" />
      </div>
    </section>
  );
}
