import React from "react";
import "../styles/DifferentiationSection.css";

const principles = [
  { over: "Chaos", title: "Clarity", description: "No random posting." },
  { over: "Guesswork", title: "Systems", description: "Structured marketing workflows." },
  { over: "", title: "Strategy + Creativity", description: "Execution backed by strategy." },
];

const DifferentiationSection: React.FC = () => (
  <section className="diff section" aria-labelledby="diff-title">
    <div className="page">
      <h2 id="diff-title" className="diff__title">
        Why Brands Choose <span className="ink-accent">Axis</span>
      </h2>
      <p className="diff__sub">Why choose Axis instead of other agencies?</p>

      <ul className="diff__table">
        {principles.map((p) => (
          <li key={p.title} className="diff__col">
            <h3 className="diff__head">
              {p.title}
              {p.over && (
                <>
                  {" "}
                  <span className="diff__over">over {p.over}</span>
                </>
              )}
            </h3>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default DifferentiationSection;
