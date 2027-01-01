"use client";

import React from "react";
import { Space_Grotesk } from "next/font/google";
import "./landing.css";
import {
  LandingNavbar,
  HeroSection,
  LeakCalculatorSection,
  ProblemSection,

  HowItWorksSection,
  ProductSection,
  AIAdvantageSection,
  DealerSection,
  PremiumSection,
  FAQSection,
  FinalCTASection,
  LandingFooter,
} from "@/components/landing";

const displayFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export default function LandingClient() {
  return (
    <div className={`pf-landing-root ${displayFont.variable}`}>
      <LandingNavbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <LeakCalculatorSection />
        <HowItWorksSection />
        <ProductSection />
        <AIAdvantageSection />
        <DealerSection />
        <PremiumSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <LandingFooter />
    </div>
  );
}
