import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import jmaveLogo from "../assets/jmave_logo_square.png";
import ihubLogo from "../assets/ihub_logo_square.png";
import jmaveHero from "../assets/jmave-hero.png";
import ihubHero from "../assets/ihub-hero.jpg";
import fitmdLogo from "../assets/fitmd_logo.jpg";
import { useAudit } from "./auditContext";

import "../styles/CaseStudyPage.css";

/* ─── HUB DATA ─────────────────────────────────────────── */

const caseHubItems = [
  {
    serial: "AX-0001",
    slug: "j-mave",
    client: "J-Mave Car Rental",
    industry: "Car Rental & Mobility Services",
    location: "Davao City",
    logo: jmaveLogo,
    heroImage: jmaveHero,
    tagline: "Building a Customer-Centered Mobility Brand",
    excerpt:
      'Transformed a traditional car rental business into a trusted mobility partner through strategic positioning, the "Go Further" brand platform, and a loyalty program that drives repeat business.',
    keyResults: [
      { label: "New Brand Platform", value: "Go Further" },
      { label: "Loyalty Program", value: "Launched" },
      { label: "Positioning", value: "Trusted Mobility Partner" },
    ],
  },
  {
    serial: "AX-0002",
    slug: "ihub-davao",
    client: "iHub Coworking Space & Bistro",
    industry: "Coworking • Lifestyle • Community",
    location: "Davao City",
    logo: ihubLogo,
    heroImage: ihubHero,
    tagline: "From Coworking Space to Lifestyle & Community Hub",
    excerpt:
      "Elevated iHub from a functional workspace into a recognized community-driven lifestyle destination through brand repositioning, content systems, and community engagement frameworks.",
    keyResults: [
      { label: "Accounts Reached", value: "112,600+" },
      { label: "Content Views", value: "350,700+" },
      { label: "Visits", value: "24,000+" },
    ],
  },
  {
    serial: "AX-0003",
    slug: "fitmd",
    client: "FitMD Medical Clinic",
    industry: "Healthcare / Physician-Led Wellness",
    location: "Davao City",
    logo: fitmdLogo,
    heroImage: fitmdLogo,
    tagline: "Building a Physician-Led Healthcare Brand Before Launch",
    excerpt:
      "Developed a complete pre-launch strategic foundation focused on trust, credibility, and patient-centered systems for a new metabolic wellness clinic.",
    keyResults: [
      { label: "Brand Position", value: "Defined" },
      { label: "Patient Framework", value: "Complete" },
      { label: "Launch Ready", value: "June 24, 2026" },
    ],
  },
];

const themes = [
  {
    title: "Deep Brand Strategy",
    desc: "Moved beyond tactics into positioning systems that create lasting differentiation.",
  },
  {
    title: "Customer-Centric Systems",
    desc: "Built retention and community mechanisms that turn one-time users into loyal advocates.",
  },
  {
    title: "Scalable Assets",
    desc: "Created brand platforms, content systems, and frameworks designed for long-term growth.",
  },
];

/* ─── COMPONENT ────────────────────────────────────────── */

const CaseStudiesHub: React.FC = () => {
  const openAudit = useAudit();

  return (
    <>
      <div className="case-hub-page">
        <section className="case-hub-hero page">
          <h1 className="case-hub-headline">Real Results. Real Brands.</h1>
          <p className="case-hub-subtitle">
            Three in-depth case studies from Axis Marketing Solutions,
            showcasing strategic brand transformation in Davao City.
          </p>
        </section>

        <ol className="case-hub-grid page">
          {caseHubItems.map((study) => {
            const numeric = study.keyResults.every((r) => /\d/.test(r.value) && r.value.length < 10);
            return (
              <li key={study.slug} className="case-hub-card">
                <Link to={`/case-studies/${study.slug}`} className="case-hub-visual" tabIndex={-1} aria-hidden="true">
                  <img src={study.heroImage} alt="" className="case-hub-hero-image" />
                </Link>

                <div className="case-hub-content">
                  <h2 className="case-hub-client">
                    <Link to={`/case-studies/${study.slug}`}>{study.client}</Link>
                  </h2>
                  <p className="case-hub-tagline">{study.tagline}</p>
                  <div className="case-hub-meta">
                    <span className="serial">{study.serial}</span>
                    <span>{study.location}</span>
                    <span className="case-hub-divider" aria-hidden="true" />
                    <span>{study.industry}</span>
                  </div>
                  <p className="case-hub-excerpt">{study.excerpt}</p>

                  <dl className={`case-hub-results ${numeric ? "is-numeric" : ""}`}>
                    {study.keyResults.map((r) => (
                      <div key={r.label} className="case-hub-result-item">
                        <dt className="case-hub-result-label">{r.label}</dt>
                        <dd className="case-hub-result-value">{r.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link to={`/case-studies/${study.slug}`} className="link-arrow case-hub-cta">
                    Read Full Case Study <ArrowRight size={18} />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>

        <section className="case-hub-themes page" aria-labelledby="themes-title">
          <h2 id="themes-title" className="section-title">
            What These Projects Share
          </h2>
          <ul className="themes-grid">
            {themes.map((t) => (
              <li key={t.title} className="theme-card">
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case-cta">
        <div className="case-cta-content">
          <h2>Ready to build a brand that stands out?</h2>
          <p>
            Let's create strategic marketing systems that deliver measurable,
            sustainable growth.
          </p>
          <button className="cta-primary" onClick={() => openAudit()}>
            Book Your Free Strategy Session
          </button>
        </div>
      </section>
    </>
  );
};

export default CaseStudiesHub;
