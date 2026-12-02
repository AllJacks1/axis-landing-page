import React from "react";
import { ArrowUpRight } from "lucide-react";
import "../styles/SalesCTA.css";

/* A cheque stub: the sister offer, clipped to the page */
const SalesCTA: React.FC = () => (
  <section id="sales-cta" className="stub" aria-labelledby="stub-title">
    <div className="stub__inner page">
      <div className="stub__copy">
        <h2 id="stub-title" className="stub__title">
          Got leads but struggling to convert them into sales?
        </h2>
        <p className="stub__desc">
          We also help businesses build systems that close deals, not just
          generate leads.
        </p>
      </div>
      <a
        href="https://avarissalessolutions.vercel.app/"
        className="btn btn--paper stub__link"
        target="_blank"
        rel="noopener noreferrer"
      >
        Check out Avaris Sales Solutions <ArrowUpRight size={18} />
      </a>
    </div>
  </section>
);

export default SalesCTA;
