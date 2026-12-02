import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/navbar_logo.png";
import { useAudit } from "./auditContext";
import "../styles/NavigationBar.css";

const links = [
  { to: "/#services", label: "Services" },
  { to: "/#process", label: "Process" },
  { to: "/works", label: "Works" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
];

const NavigationBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const openAudit = useAudit();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (to: string) =>
    !to.includes("#") && (pathname === to || pathname.startsWith(to + "/"));

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__bar page">
        <Link to="/" className="nav__logo" aria-label="Axis Marketing Solutions, home">
          <img src={logo} alt="Axis Marketing Solutions" />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={() => `nav__link ${isCurrent(l.to) ? "is-current" : ""}`}
              aria-current={isCurrent(l.to) ? "page" : undefined}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button className="btn btn--ink nav__cta" onClick={() => openAudit()}>
          Book Free Audit
        </button>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div id="nav-sheet" className={`nav__sheet ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ol className="nav__sheet-list">
            {links.map((l, i) => (
              <li key={l.to}>
                <Link to={l.to} className="nav__sheet-link" onClick={() => setOpen(false)}>
                  <span className="serial">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <button
          className="btn btn--ink nav__sheet-cta"
          onClick={() => {
            setOpen(false);
            openAudit();
          }}
        >
          Book Free Marketing Audit
        </button>
      </div>
    </header>
  );
};

export default NavigationBar;
