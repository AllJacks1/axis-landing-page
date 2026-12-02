import React from "react";
import { ArrowRight } from "lucide-react";
import { useAudit } from "./auditContext";
import { GuillocheRosette } from "./Guilloche";
import "../styles/OfferSection.css";

const offerBenefits = ["Brand audit", "Content strategy review", "Growth opportunities"];

const OfferSection: React.FC = () => {
  const openAudit = useAudit();

  return (
    <section id="audit" className="offer section" aria-labelledby="offer-title">
      <div className="page">
        <div className="coupon">
          <div className="coupon__body">
            <h2 id="offer-title" className="coupon__title">
              Get a Free <span className="ink-accent">1-Hour Marketing Audit</span>
            </h2>
            <p className="coupon__subhead">What you get:</p>
            <ul className="coupon__list">
              {offerBenefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <button className="btn btn--ink" onClick={() => openAudit({ title: "Book a Free Marketing Audit now" })}>
              Book Free Audit <ArrowRight size={18} />
            </button>
            <div className="coupon__meta">
              <span className="legend">Step 01 of our process · Marketing Audit</span>
              <span className="serial">Nº V-0001</span>
            </div>
          </div>

          <div className="coupon__stub" aria-hidden="true">
            <GuillocheRosette className="coupon__rosette" size={400} rings={22} lobes={10} />
            <span className="coupon__denom">1</span>
            <span className="coupon__unit">hour</span>
            <span className="coupon__free">Free</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
