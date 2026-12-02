import React from "react";
import { GuillocheRosette } from "./Guilloche";
import "../styles/AboutSection.css";

const beliefs = ["Clearer", "Stronger", "More visible", "More profitable"];

const AboutSection: React.FC = () => (
  <section id="about" className="about section" aria-labelledby="about-title">
    <div className="about__grid page">
      <figure className="about__seal">
        <GuillocheRosette className="about__rosette" size={520} rings={28} lobes={16} />
        <blockquote className="about__quote">Every brand has potential.</blockquote>
        <figcaption className="legend">Our core belief</figcaption>
      </figure>

      <div className="about__body">
        <h2 id="about-title" className="about__title">
          About <span className="ink-accent">Axis Marketing Solutions</span>
        </h2>

        <p className="about__lead">
          Axis was built on a simple belief: <strong>Every brand has potential.</strong>
        </p>
        <p>
          Our mission is to unlock that potential through strategic marketing,
          creative design, and powerful storytelling.
        </p>
        <p className="about__noise">We're not here to create noise.</p>
        <p>We're here to help businesses become:</p>

        <ul className="about__beliefs">
          {beliefs.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <p className="about__closing">
          Because when <em>strategy</em> meets <em>creativity</em>, marketing
          becomes <strong>unstoppable</strong>.
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
