import { Helmet } from "react-helmet-async";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import DifferentiationSection from "./components/DifferentiationSection";
import FinalConversionSection from "./components/FinalConversionSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import NavigationBar from "./components/NavigationBar";
import OfferSection from "./components/OfferSection";
import ProblemSection from "./components/ProblemSection";
import ProcessSection from "./components/ProcessSection";
import SalesCTA from "./components/SalesCTA";
import ServicesSection from "./components/ServicesSection";
import SolutionSection from "./components/SolutionSection";
import Works from "./components/Works";
import CaseStudyPageIhub from "./components/CaseStudiesIhub";
import CaseStudyPageJmave from "./components/CaseStudyJMave";
import CaseStudiesHub from "./components/CaseStudies";
import CaseStudyPageFitmd from "./components/CaseStudiesFitmd";
import ContactModal from "./components/ContactModal";
import { AuditContext, type AuditRequest } from "./components/auditContext";

/* Scroll to the hash target on route change, or to the top of a new page */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const Shell = ({ children }: { children: ReactNode }) => (
  <>
    <NavigationBar />
    <main id="main">{children}</main>
    <Footer />
  </>
);

export default function App() {
  const [audit, setAudit] = useState<AuditRequest | null>(null);
  const openAudit = useCallback((req: AuditRequest = {}) => setAudit(req), []);

  return (
    <AuditContext.Provider value={openAudit}>
      <Helmet>
        <title>Axis Marketing Solutions | Strategic Marketing That Converts</title>
        <meta
          name="description"
          content="Axis Marketing Solutions helps businesses grow through strategic branding, content, and marketing systems that turn attention into real customers."
        />
        <meta
          name="keywords"
          content="marketing agency Philippines, social media marketing Davao, branding services, paid ads, content marketing"
        />
        <meta property="og:title" content="Axis Marketing Solutions | Turn Attention Into Customers" />
        <meta
          property="og:description"
          content="We build marketing systems that attract, engage, and convert. Stop guessing. Start growing."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://axis.astragroupph.com/" />
        <meta name="theme-color" content="#4b006e" />
      </Helmet>

      <ScrollManager />

      <Routes>
        <Route
          path="/"
          element={
            <Shell>
              <HeroSection />
              <ProblemSection />
              <SolutionSection />
              <ServicesSection />
              <SalesCTA />
              <ProcessSection />
              <OfferSection />
              <AboutSection />
              <DifferentiationSection />
              <FinalConversionSection />
              <ContactSection />
            </Shell>
          }
        />
        <Route path="/works" element={<Shell><Works /></Shell>} />
        <Route path="/case-studies" element={<Shell><CaseStudiesHub /></Shell>} />
        <Route path="/case-studies/ihub-davao" element={<Shell><CaseStudyPageIhub /></Shell>} />
        <Route path="/case-studies/j-mave" element={<Shell><CaseStudyPageJmave /></Shell>} />
        <Route path="/case-studies/fitmd" element={<Shell><CaseStudyPageFitmd /></Shell>} />
      </Routes>

      <ContactModal
        isOpen={audit !== null}
        onClose={() => setAudit(null)}
        title={audit?.title ?? "Book your Free 1-Hour Marketing Audit"}
        description={audit?.description ?? "Fill out the form below and we'll get back to you within 24 hours."}
        service={audit?.service}
      />
    </AuditContext.Provider>
  );
}
