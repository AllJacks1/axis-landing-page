import React from "react";
import { Link } from "react-router-dom";
import { GuillocheBand } from "./Guilloche";
import "../styles/Footer.css";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <GuillocheBand className="footer__band" width={1600} height={110} lines={16} />
      <div className="footer__grid page">
        <div className="footer__brand">
          <p className="footer__name">Axis Marketing Solutions</p>
          <p className="footer__tagline">Let’s turn your vision into visuals.</p>
          <p className="footer__desc">
            Helping brands stand out through strategic marketing, creative
            content, and data-driven growth systems.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <p className="footer__head">Explore</p>
          <Link to="/#services">Services</Link>
          <Link to="/#process">Process</Link>
          <Link to="/works">Works</Link>
          <Link to="/case-studies">Case Studies</Link>
          <Link to="/#about">About</Link>
        </nav>

        <div className="footer__col">
          <p className="footer__head">Get in Touch</p>
          <a href="mailto:axismarketing@astragroupph.com">axismarketing@astragroupph.com</a>
          <a href="tel:+639309320571">+63 930 932 0571</a>
          <a href="https://web.facebook.com/yourmsaxis" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>

      <div className="footer__bottom page">
        <p>© {year} Axis Marketing Solutions. All rights reserved.</p>
        <p>Davao City, Philippines</p>
      </div>
    </footer>
  );
};

export default Footer;
