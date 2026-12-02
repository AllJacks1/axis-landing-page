import React, { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import socialMediaImg from "../assets/social-media-management.jpg";
import brandingImg from "../assets/branding.png";
import advertisingImg from "../assets/paid-advertising.jpg";
import productionImg from "../assets/photo-video-production.jpg";
import strategyImg from "../assets/marketing-strategy.jpg";
import consultingImg from "../assets/marketing-consultation.jpg";
import { useAudit } from "./auditContext";
import "../styles/ServicesSection.css";

interface Service {
  id: string;
  image: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
}

const services: Service[] = [
  {
    id: "social-media",
    image: socialMediaImg,
    title: "Social Media Management",
    shortDescription: "Strategic content planning and engagement across all platforms.",
    fullDescription:
      "We create and execute comprehensive social media strategies that build brand awareness, engage your audience, and drive conversions. Our team handles everything from content creation to community management.",
    features: [
      "Content calendar development and scheduling",
      "Community engagement and reputation management",
      "Analytics tracking and performance reporting",
      "Paid social campaign management",
    ],
  },
  {
    id: "branding-design",
    image: brandingImg,
    title: "Branding & Design",
    shortDescription: "Logos, visuals, and comprehensive brand identity systems.",
    fullDescription:
      "We craft distinctive brand identities that resonate with your target audience and set you apart from competitors. From logo design to complete brand guidelines, we ensure consistency across all touchpoints.",
    features: [
      "Logo design and visual identity systems",
      "Brand strategy and positioning",
      "Marketing collateral design",
      "Brand guidelines documentation",
      "Packaging and merchandise design",
    ],
  },
  {
    id: "paid-advertising",
    image: advertisingImg,
    title: "Paid Advertising",
    shortDescription: "Conversion-driven ad campaigns that maximize ROI.",
    fullDescription:
      "Our data-driven approach to paid advertising ensures every peso spent contributes to your business growth. We optimize campaigns across multiple platforms to reach your ideal customers at the right time.",
    features: [
      "Google Ads and search campaign management",
      "Meta (Facebook/Instagram) advertising",
      "Retargeting and remarketing setups",
    ],
  },
  {
    id: "photo-video",
    image: productionImg,
    title: "Photo & Video Production",
    shortDescription: "Scroll-stopping visuals that capture attention.",
    fullDescription:
      "Professional photography and videography services that elevate your brand's visual storytelling. From product shoots to brand documentaries, we create content that engages and converts.",
    features: [
      "Professional product photography",
      "Brand story and documentary videos",
      "Social media content creation",
      "Drone and aerial videography",
      "Post-production and editing services",
    ],
  },
  {
    id: "marketing-strategy",
    image: strategyImg,
    title: "Marketing Strategy",
    shortDescription: "Data-driven growth direction and market analysis.",
    fullDescription:
      "We develop comprehensive marketing strategies aligned with your business objectives. Our analytical approach ensures every tactic supports your long-term growth and market positioning goals.",
    features: [
      "Market research and competitive analysis",
      "Customer persona development",
      "Multi-channel strategy planning",
      "KPI definition and tracking setup",
      "Quarterly strategy reviews and adjustments",
    ],
  },
  {
    id: "marketing-consulting",
    image: consultingImg,
    title: "Marketing Consulting",
    shortDescription: "Expert guidance and strategic campaign planning.",
    fullDescription:
      "Get expert marketing guidance without the overhead of a full-time CMO. Our consulting services provide strategic direction, team training, and ongoing support to elevate your marketing efforts.",
    features: [
      "Marketing audit and gap analysis",
      "Team training and workshops",
      "Campaign planning and oversight",
      "Vendor selection and management",
      "Monthly strategy sessions",
    ],
  },
];

const ServicesSection: React.FC = () => {
  const [open, setOpen] = useState<string | null>(null);
  const openAudit = useAudit();

  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="page">
        <header className="services__head">
          <h2 id="services-title" className="services__title">
            Our <span className="ink-accent">Marketing Solutions</span>
          </h2>
          <p className="services__note">
            Six services, one strategy behind them. Open any line for what's included.
          </p>
        </header>

        <ul className="services__ledger">
          {services.map((s) => {
            const isOpen = open === s.id;
            const panelId = `svc-${s.id}`;
            return (
              <li key={s.id} className={`svc ${isOpen ? "is-open" : ""}`}>
                <button
                  className="svc__row"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                >
                  <img className="svc__thumb" src={s.image} alt="" loading="lazy" />
                  <span className="svc__name">{s.title}</span>
                  <span className="svc__short">{s.shortDescription}</span>
                  <span className="svc__toggle" aria-hidden="true">
                    <Plus size={20} />
                  </span>
                </button>

                <div id={panelId} className="svc__panel" role="region" aria-label={s.title} hidden={!isOpen}>
                  <img className="svc__image" src={s.image} alt={s.title} loading="lazy" />
                  <div className="svc__body">
                    <p>{s.fullDescription}</p>
                    <h3 className="legend">What's included</h3>
                    <ul className="svc__features">
                      {s.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <button
                      className="btn btn--ink"
                      onClick={() =>
                        openAudit({
                          title: `Inquire about ${s.title}`,
                          service: s.id,
                        })
                      }
                    >
                      Inquire about {s.title} <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
