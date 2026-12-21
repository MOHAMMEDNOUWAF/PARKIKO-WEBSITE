import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import Statistics from "./components/Statistics";
import Organizations from "./components/Organizations";
import Testimonials from "./components/Testimonials";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import DataDeletion from "./pages/DataDeletion";
import { normalizePath } from "./utils/router";

const PAGE_TITLES = {
  "/": "PARKIKO – Valet Parking Service | Park Smart. Live Stress Free.",
  "/privacy-policy": "Privacy Policy | PARKIKO – Valet Parking Service",
  "/terms": "Terms of Service | PARKIKO – Valet Parking Service",
  "/data-deletion": "Account & Data Deletion | PARKIKO – Valet Parking Service",
};

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onLocationChange = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    window.addEventListener("popstate", onLocationChange);
    return () => window.removeEventListener("popstate", onLocationChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] || PAGE_TITLES["/"];
  }, [currentPath]);

  const renderMainContent = () => {
    switch (currentPath) {
      case "/privacy-policy":
        return <PrivacyPolicy />;
      case "/terms":
        return <TermsOfService />;
      case "/data-deletion":
        return <DataDeletion />;
      default:
        return (
          <>
            {/* B. Hero Section */}
            <Hero />

            {/* C. Our Services */}
            <Services />

            {/* D. How It Works */}
            <HowItWorks />

            {/* E. Why Choose Parkiko */}
            <WhyChooseUs />

            {/* F. Business Statistics */}
            <Statistics />

            {/* G. Trusted Organizations */}
            <Organizations />

            {/* H. Testimonials */}
            <Testimonials />

            {/* I. Contact / CTA Section */}
            <ContactCTA />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col bg-white text-[#101820] selection:bg-[#EAF5EF] selection:text-[#00452F]">
      {/* A. Navigation Bar */}
      <Navbar currentPath={currentPath} />

      <main className="flex-grow">{renderMainContent()}</main>

      {/* I. Footer */}
      <Footer />
    </div>
  );
}
