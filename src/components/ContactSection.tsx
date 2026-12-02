import React from "react";
import "../styles/ContactSection.css";

const ContactSection: React.FC = () => (
  <section id="contact" className="contact section" aria-labelledby="contact-title">
    <div className="contact__grid page">
      <div className="contact__intro">
        <h2 id="contact-title" className="contact__title">
          Contact Axis Marketing Solutions
        </h2>
        <p className="contact__sub">
          Ready to transform your marketing? Reach out and let's discuss how we
          can help your brand stand out.
        </p>
        <p className="contact__reply">We typically respond within 2 hours</p>
      </div>

      <dl className="register">
        <div className="register__row">
          <dt className="legend">Email</dt>
          <dd>
            <a href="mailto:axismarketing@astragroupph.com">axismarketing@astragroupph.com</a>
          </dd>
        </div>
        <div className="register__row">
          <dt className="legend">Phone</dt>
          <dd>
            <a href="tel:+639309320571">+63 930 932 0571</a>
          </dd>
        </div>
        <div className="register__row">
          <dt className="legend">Office</dt>
          <dd>
            <a href="https://maps.app.goo.gl/5MbCRRe86jG3j6A29" target="_blank" rel="noopener noreferrer">
              iHub at Pines Place, Pioneer Drive
            </a>
            <span>Brgy. Wilfredo Aquino, Bajada, Davao City, Philippines, 8000</span>
            <span className="register__note">Near Bluepost Boiling Crabs &amp; Shrimps</span>
          </dd>
        </div>
        <div className="register__row">
          <dt className="legend">Hours</dt>
          <dd>
            <strong>8am – 7pm Marketing Support</strong>
            <span>Chat support (Meta 24/7)</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default ContactSection;
