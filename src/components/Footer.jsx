import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { SITE, waLink } from "../data.js";
import { WhatsAppIcon, InstagramIcon, YoutubeIcon, FacebookIcon } from "./Contact.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__cta">
        <div>
          <h2>Your next holiday is one conversation away.</h2>
          <p>Talk to a real By2 Travel expert — no bots, no pressure, just a plan that fits.</p>
        </div>
        <div className="footer__cta-btns">
          <a className="btn btn--wa" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> WhatsApp us</a>
          <a className="btn btn--light" href={SITE.phoneHref}><Phone size={18} /> {SITE.phone}</a>
        </div>
      </div>

      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img src="/img/by2travel-logo.webp" alt="By2 Travel" className="footer__logo" loading="lazy" />
          <p>{SITE.tagline}</p>
          <p className="footer__iata"><ShieldCheck size={16} /> IATA certified · Government approved</p>
          <div className="footer__social">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>
          </div>
        </div>
        <div>
          <h3>Holidays</h3>
          <ul>
            <li><Link to="/holidays?type=intl">International</Link></li>
            <li><Link to="/holidays?type=india">India</Link></li>
            <li><Link to="/holidays?type=fixed">Group departures</Link></li>
            <li><Link to="/holidays?type=honeymoon">Honeymoon</Link></li>
            <li><Link to="/holidays?type=south">South India specials</Link></li>
          </ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li><Link to="/visa">Visa assistance</Link></li>
            <li><Link to="/corporate">Corporate &amp; MICE</Link></li>
            <li><Link to="/weddings">Destination weddings</Link></li>
            <li><Link to="/plan-my-trip">Custom trip planner</Link></li>
            <li><Link to="/#emi">Travel now, pay later</Link></li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/#reviews">Traveller reviews</Link></li>
            <li><Link to="/#faq">FAQs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer__reach">
          <h3>Visit us</h3>
          <p><MapPin size={16} /> {SITE.address}</p>
          <p><Phone size={16} /> <a href={SITE.phoneHref}>{SITE.phone}</a> · {SITE.landline}</p>
          <p><Mail size={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </div>

      <div className="wrap footer__bottom">
        <span>© {new Date().getFullYear()} By2 Travel. All rights reserved.</span>
        <span className="footer__legal">
          <Link to="/contact">Privacy policy</Link>
          <Link to="/contact">Terms of use</Link>
          <Link to="/contact">Cancellation policy</Link>
        </span>
      </div>
    </footer>
  );
}
