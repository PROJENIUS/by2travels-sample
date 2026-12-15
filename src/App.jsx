import { useEffect, useState } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, UserRound, X } from "lucide-react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { FloatingContact } from "./components/Contact.jsx";
import Home from "./pages/Home.jsx";
import Holidays from "./pages/Holidays.jsx";
import PackagePage from "./pages/PackagePage.jsx";
import PlanTrip from "./pages/PlanTrip.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import About from "./pages/About.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import { SITE, waLink } from "./data.js";

/* new page → start at the top (or at #section when the link has one) */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section")];
    const items = [...document.querySelectorAll("main .section-head, main .pcard, main .offer-card, main .why__card, main .dest, main .dep, main .steps > li, main .visa-card, main .review, main .pkg-block, main .contact-card, main .trip-builder__copy, main .trip-story-card")];
    const nodes = [...sections, ...items];
    const sectionEffects = ["rise", "left", "zoom", "right"];
    sections.forEach((node) => {
      node.setAttribute("data-scroll-section", "");
      node.setAttribute("data-scroll-direction", "down");
      node.setAttribute("data-scroll-effect", sectionEffects[sections.indexOf(node) % sectionEffects.length]);
    });
    items.forEach((node, index) => {
      node.setAttribute("data-scroll-item", "");
      node.setAttribute("data-scroll-index", String(index % 4));
      node.setAttribute("data-scroll-direction", "down");
      const effect = node.matches(".offer-card, .dest, .dep") ? "side" : node.matches(".steps > li, .trip-story-card") ? "scale" : node.matches(".section-head, .review, .pkg-block, .contact-card, .visa-card, .trip-builder__copy") ? "fade" : "rise";
      node.setAttribute("data-scroll-effect", effect);
      node.style.setProperty("--scroll-stagger", String(index % 4));
    });
    let observer;
    let stopTracking = () => {};
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let lastY = window.scrollY;
      let direction = "down";
      const trackDirection = () => {
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 2) direction = y > lastY ? "down" : "up";
        lastY = y;
      };
      window.addEventListener("scroll", trackDirection, { passive: true });
      stopTracking = () => window.removeEventListener("scroll", trackDirection);
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-scroll-preparing", "");
            entry.target.setAttribute("data-scroll-direction", direction);
            entry.target.getBoundingClientRect();
            window.requestAnimationFrame(() => {
              entry.target.removeAttribute("data-scroll-preparing");
              entry.target.setAttribute("data-revealed", "");
            });
          } else {
            entry.target.removeAttribute("data-revealed");
          }
        });
      }, { threshold: 0.01, rootMargin: "0px 0px -36px 0px" });
      nodes.forEach((node) => observer.observe(node));
    } else {
      nodes.forEach((node) => node.setAttribute("data-revealed", ""));
    }
    if (hash) {
      const t = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => { window.clearTimeout(t); observer?.disconnect(); stopTracking(); };
    }
    window.scrollTo(0, 0);
    return () => { observer?.disconnect(); stopTracking(); };
  }, [pathname, hash]);
  return null;
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="reading-progress" style={{ "--read-progress": `${progress}%` }} aria-hidden="true" />;
}

function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", destination: "" });
  const [error, setError] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 5000);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);
  const update = (key) => (event) => { setForm((value) => ({ ...value, [key]: event.target.value })); setError(""); };
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!/^([+]?[0-9][0-9\s-]{8,14})$/.test(form.phone.trim())) return setError("Please enter a valid phone number.");
    const message = [
      "Hi By2 Travel! Please help me plan a holiday.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Destination: ${form.destination.trim() || "Not sure yet"}`,
      "Enquiry from the website welcome offer.",
    ].join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setOpen(false);
  };
  if (!open) return null;
  return (
    <div className="enquiry-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button className="enquiry-modal__close" type="button" onClick={() => setOpen(false)} aria-label="Close enquiry form"><X size={20} /></button>
        <span className="enquiry-modal__eyebrow">Your next trip starts here</span>
        <h2 id="enquiry-title">Let’s plan a holiday that feels like yours.</h2>
        <p>Share a few details and a By2 travel expert will help you shape the trip.</p>
        <form onSubmit={submit} noValidate>
          <label className="enquiry-field"><span><UserRound size={16} /> Your name</span><input autoFocus name="name" autoComplete="name" value={form.name} onChange={update("name")} placeholder="Full name" /></label>
          <label className="enquiry-field"><span><Phone size={16} /> Phone or WhatsApp number</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210" /></label>
          <label className="enquiry-field"><span><MapPin size={16} /> Where would you like to go?</span><input name="destination" value={form.destination} onChange={update("destination")} placeholder="A destination, or ‘Not sure yet’" /></label>
          {error && <p className="enquiry-modal__error" role="alert">{error}</p>}
          <button className="btn btn--primary enquiry-modal__submit" type="submit">Plan my holiday on WhatsApp <ArrowRight size={17} /></button>
          <small className="enquiry-modal__note">WhatsApp opens with your details for you to review and send. No spam.</small>
        </form>
      </section>
    </div>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="wrap empty-state">
        <h1 className="h2">This page took a different route.</h1>
        <p>The page you were looking for isn't here. Let's get you back on track.</p>
        <Link className="btn btn--primary" to="/">Back to home</Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <ReadingProgress />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/holidays" element={<Holidays />} />
          <Route path="/holidays/:slug" element={<PackagePage />} />
          <Route path="/plan-my-trip" element={<PlanTrip />} />
          <Route path="/visa" element={<ServicePage kind="visa" />} />
          <Route path="/corporate" element={<ServicePage kind="corporate" />} />
          <Route path="/weddings" element={<ServicePage kind="weddings" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
      <EnquiryPopup />
    </>
  );
}
