import React from "react";
import { ArrowRight } from "lucide-react";
import { useAudit } from "./auditContext";
import { GuillocheRosette } from "./Guilloche";
import "../styles/FinalConversionSection.css";

const FinalConversionSection: React.FC = () => {
  const openAudit = useAudit();

  return (
    <section className="closer" aria-labelledby="closer-title">
      <GuillocheRosette className="closer__rosette" size={900} rings={40} lobes={18} />
      <div className="closer__inner page">
        <h2 id="closer-title" className="closer__title">
          Stop Blending In.
          <br />
          <em>Start Standing Out.</em>
        </h2>
        <div className="closer__copy">
          <p>Your competitors are already capturing attention.</p>
          <p>Make sure your brand is the one customers remember.</p>
        </div>
        <button
          className="btn btn--paper closer__cta"
          onClick={() => openAudit({ title: "Book a Free Marketing Audit now" })}
        >
          Book Free Marketing Audit <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default FinalConversionSection;
