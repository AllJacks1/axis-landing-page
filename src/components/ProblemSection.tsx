import React from "react";
import "../styles/ProblemSection.css";

const problems = [
  {
    head: "Results become inconsistent and unpredictable.",
    body: "One month shows promise, the next falls flat, leaving you guessing what actually works.",
  },
  {
    head: "Brand presence becomes scattered across platforms.",
    body: "Your message gets lost in the noise, failing to build recognition or trust with your audience.",
  },
  {
    head: "And businesses struggle to turn attention into paying customers.",
    body: "Traffic and likes don't translate to revenue when there's no clear path from interest to purchase.",
  },
];

const ProblemSection: React.FC = () => (
  <section className="problem section" aria-labelledby="problem-title">
    <div className="problem__grid page">
      <div className="problem__lead">
        <h2 id="problem-title" className="problem__title">
          When there's no clear direction, <span className="ink-accent">marketing becomes effort without results.</span>
        </h2>
        <p className="problem__intro">
          Without a strategic foundation, businesses find themselves trapped in a
          cycle of activity without progress.
        </p>
      </div>

      <ul className="problem__list">
        {problems.map((p) => (
          <li key={p.head} className="problem__item">
            <h3>{p.head}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </div>

    <p className="problem__verdict page">
      This is what happens when <em>tactics replace strategy.</em>
    </p>
  </section>
);

export default ProblemSection;
