import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import jmaveLogo from "../assets/jmave_logo.png";
import avarisLogo from "../assets/avaris_logo.png";
import ihubLogo from "../assets/ihub_logo.png";
import axialLogo from "../assets/axial_logo.png";
import astriaLogo from "../assets/astria_logo.png";
import AuditForm from "./AuditForm";
import { GuillocheRosette } from "./Guilloche";
import { FigureSlot } from "./PrintMarks";
import "../styles/HeroSection.css";

const clients = [
  { logo: jmaveLogo, name: "J-MaVe Cars", line: "Car Rental Davao", href: "https://facebook.com/JMaveCars" },
  { logo: avarisLogo, name: "Avaris", line: "Sales Solutions", href: "https://facebook.com/profile.php?id=61576153880445" },
  { logo: ihubLogo, name: "I-Hub Davao", line: "CoWorking Space and Bistro", href: "https://facebook.com/ihubdvo" },
  { logo: axialLogo, name: "Axial", line: "Real Estate Services", href: "https://facebook.com/AxialRES" },
  { logo: astriaLogo, name: "Astria Insurance Solutions", line: "Life & Non-Life Insurance Services", href: "https://facebook.com/astria.insurance" },
];

const valuePoints = [
  "Strategic Social Media Management",
  "Paid Ads That Convert",
  "Branding That People Remember",
  "Content That Turns Followers Into Customers",
];

const HeroSection: React.FC = () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__note page">
        <div className="hero__copy">
          <div className="hero__title-wrap">
            <GuillocheRosette className="hero__rosette" size={640} rings={34} lobes={14} draw />
            <h1 id="hero-title" className="hero__title">
              Turning Your Vision Into <span className="ink-accent">Visuals</span>
            </h1>
          </div>

          <p className="hero__sub">
            Axis Marketing Solutions helps businesses stand out with strategic
            branding, creative design, and marketing systems that turn attention
            into real customers.
          </p>
          <p className="hero__punch">Because likes don't pay the bills. Results do.</p>
        </div>

        <div className="hero__denomination">
          <div className="hero__figure">
            <FigureSlot className="hero__figure-num" value="112,600+" slots={7} />
            <span className="hero__figure-label">unique accounts reached</span>
          </div>
          <div className="origin">
            <span>iHub Coworking Space &amp; Bistro</span>
            <span className="origin__dot" />
            <span>latest 3 months</span>
            <span className="origin__dot" />
            <Link to="/case-studies/ihub-davao" className="link-arrow">
              Read case file AX-0002 <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="hero__voucher">
          <AuditForm variant="compact" headingLevel="h2" />
          <Link to="/#process" className="hero__secondary link-arrow">
            See How We Help Brands Grow <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Microtext band: the note's printed border, carrying the four promises */}
      <div className="hero__microtext" aria-label="What we do">
        <ul className="page">
          <li className="hero__microtext-lead">Strategic Marketing That Converts</li>
          {valuePoints.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </div>

      <div className="hero__trust page">
        <p className="legend">Trusted by growing brands</p>
        <ul className="hero__clients">
          {clients.map((c) => (
            <li key={c.name}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="hero__client">
                <img src={c.logo} alt="" />
                <span>
                  <strong>{c.name}</strong>
                  <small>{c.line}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroSection;
