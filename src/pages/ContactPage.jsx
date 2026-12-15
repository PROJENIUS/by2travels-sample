import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE, waLink } from "../data.js";
import { LeadForm } from "../components/Blocks.jsx";
import { WhatsAppIcon } from "../components/Contact.jsx";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Contact</span></nav>
          <span className="eyebrow">Contact us</span>
          <h1 className="h1">Come say vanakkam — or just call.</h1>
          <p className="lead">Visit our Madurai office, call, email or WhatsApp. A holiday expert is always happy to help.</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap contact-layout">
          <div className="contact-cards">
            <a className="contact-card contact-card--wa" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={26} /><span><strong>WhatsApp</strong>Fastest reply · {SITE.phone}</span></a>
            <a className="contact-card" href={SITE.phoneHref}><Phone size={24} /><span><strong>Call us</strong>{SITE.phone} · {SITE.landline}</span></a>
            <a className="contact-card" href={`mailto:${SITE.email}`}><Mail size={24} /><span><strong>Email</strong>{SITE.email}</span></a>
            <div className="contact-card"><Clock size={24} /><span><strong>Support</strong>24x7 for travellers on a trip</span></div>
            <div className="contact-card contact-card--wide"><MapPin size={24} /><span><strong>Head office</strong>{SITE.address}</span></div>
            <iframe className="contact-map" title="By2 Travel office on Google Maps" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <LeadForm title="Send us your trip idea" source="Contact page" />
        </div>
      </section>
    </>
  );
}
