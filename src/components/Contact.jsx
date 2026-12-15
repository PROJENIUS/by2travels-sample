import { Link, useLocation } from "react-router-dom";
import { Phone, Send } from "lucide-react";
import { SITE, waLink } from "../data.js";

/* WhatsApp glyph: chat bubble with a phone handset */
export function WhatsAppIcon({ size = 20, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Z" fill="currentColor" opacity=".18" />
      <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.6.5l.7 1.7c.1.3 0 .5-.1.7l-.6.7c.7 1.3 1.7 2.3 3 3l.7-.6c.2-.2.5-.2.7-.1l1.7.7c.3.1.5.3.5.6v.6c0 .3-.1.7-.6.9-.7.4-1.9.6-3.7-.4a9.9 9.9 0 0 1-3.8-3.8c-1-1.8-.8-3-.4-3.7Z" fill="currentColor" />
    </svg>
  );
}

/* desktop: round WhatsApp button · phones: a bar with Call / WhatsApp / Get quote */
export function FloatingContact() {
  // package pages carry their own bottom bar with the price, so skip this one there
  const onPackage = useLocation().pathname.startsWith("/holidays/");
  return (
    <>
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with a holiday expert on WhatsApp">
        <WhatsAppIcon size={30} />
        <span className="wa-float__tip">Chat with an expert</span>
      </a>
      {!onPackage && <nav className="mobile-bar" aria-label="Quick contact">
        <a href={SITE.phoneHref}><Phone size={19} /> Call</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mobile-bar__wa"><WhatsAppIcon size={20} /> WhatsApp</a>
        <Link to="/plan-my-trip" className="mobile-bar__cta"><Send size={18} /> Get quote</Link>
      </nav>}
    </>
  );
}

/* simple social glyphs (outline style, matches the other icons) */
const glyph = (paths) => function Glyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
  );
};
export const InstagramIcon = glyph(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></>);
export const YoutubeIcon = glyph(<><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9.2 5 2.8-5 2.8Z" fill="currentColor" /></>);
export const FacebookIcon = glyph(<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" />);
