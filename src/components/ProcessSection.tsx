import React from "react";
import "../styles/ProcessSection.css";

const steps = [
  {
    step: "01",
    title: "Marketing Audit",
    description: "We analyze your brand, audience, and marketing gaps.",
  },
  {
    step: "02",
    title: "Strategic Execution",
    description: "Content, ads, and campaigns aligned with your goals.",
  },
  {
    step: "03",
    title: "Growth Optimization",
    description: "We refine strategies and scale results.",
  },
];

/* The process as the page's exposed spine: one line, three stations */
const ProcessSection: React.FC = () => (
  <section id="process" className="process section" aria-labelledby="process-title">
    <div className="process__grid page">
      <h2 id="process-title" className="process__title">
        How We Turn <span className="ink-accent">Vision Into Results</span>
      </h2>

      <ol className="process__spine">
        {steps.map((s) => (
          <li key={s.step} className="station">
            <span className="station__num" aria-hidden="true">
              {s.step}
            </span>
            <div className="station__body">
              <h3 className="station__title">
                <span className="visually-hidden">Step {Number(s.step)}: </span>
                {s.title}
              </h3>
              <p>{s.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ProcessSection;
