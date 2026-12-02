import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAudit } from "./auditContext";
import { GuillocheBand } from "./Guilloche";
import { FigureSlot, GoldSeal, Microtext } from "./PrintMarks";
import "../styles/SolutionSection.css";

const promises = [
  "Increase visibility",
  "Attract qualified leads",
  "Build strong brand identities",
  "Turn content into revenue",
];

/* The path from attention to revenue, every figure from the iHub case file */
const ledger = [
  { label: "Unique accounts reached", value: "112,600+" },
  { label: "Content views", value: "350,700+" },
  { label: "Page visits", value: "24,000+" },
  { label: "Link clicks", value: "1,400+" },
  { label: "Community followers", value: "5,000+" },
];

const SolutionSection: React.FC = () => {
  const openAudit = useAudit();

  return (
    <section className="solution section" aria-labelledby="solution-title">
      <div className="solution__grid page">
        <div className="solution__copy">
          <h2 id="solution-title" className="solution__title">
            Marketing Systems That Turn <span className="ink-accent">Attention Into Revenue</span>
          </h2>
          <p className="solution__intro">
            <strong>Axis Marketing Solutions</strong> helps businesses:
          </p>
          <ol className="solution__promises">
            {promises.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          <button className="btn btn--ink" onClick={() => openAudit()}>
            Get Started <ArrowRight size={18} />
          </button>
        </div>

        <figure className="certificate">
          <Microtext className="certificate__micro certificate__micro--top" text="iHub Coworking Space & Bistro · Case file AX-0002" />
          <GuillocheBand className="certificate__band" width={800} height={90} lines={12} />
          <figcaption className="certificate__head">
            <span className="certificate__client">iHub Coworking Space &amp; Bistro</span>
            <span className="serial">AX-0002</span>
          </figcaption>
          <p className="certificate__period">
            Reported by iHub Coworking Space &amp; Bistro · latest 3 months
          </p>

          <dl className="certificate__ledger">
            {ledger.map((row) => (
              <div key={row.label} className="certificate__row">
                <dt>{row.label}</dt>
                <dd>
                  <FigureSlot value={row.value} slots={6} />
                </dd>
              </div>
            ))}
            <div className="certificate__row certificate__row--total">
              <dt>Monthly revenue stability</dt>
              <dd>
                <FigureSlot value="₱600,000+" slots={6} />
              </dd>
            </div>
          </dl>

          <div className="certificate__foot">
            <Link to="/case-studies/ihub-davao" className="link-arrow">
              Read the full case file <ArrowRight size={16} />
            </Link>
            <GoldSeal className="certificate__seal" />
          </div>
          <Microtext className="certificate__micro certificate__micro--bottom" text="Strategy · Creativity · Execution · Results" />
        </figure>
      </div>
    </section>
  );
};

export default SolutionSection;
