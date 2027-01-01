"use client";

import React, { useState } from "react";
import Box from "@mui/material/Box";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Reveal } from "./animations";

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is Bravik AI?",
      a: "Bravik AI is an AI-powered WhatsApp sales assistant built specifically for real-estate dealers and brokerages. It connects directly with your official WhatsApp Business number to engage prospective buyers, understand their requirements (budget, BHK, micro-locality), deterministically match your private inventory, and log qualified leads directly into your dashboard.",
    },
    {
      q: "Is Bravik AI a property listing website or marketplace?",
      a: "No. Bravik AI is NOT a property marketplace or consumer portal like 99acres or MagicBricks. There is no public property directory. Each dealer has a private, isolated workspace where they manage their own property catalog, WhatsApp conversations, and proprietary leads.",
    },
    {
      q: "Does Bravik AI use my own WhatsApp Business account?",
      a: "Yes. Bravik AI connects to your verified WhatsApp Business presence using Meta's official Cloud API infrastructure. All messages are sent and received through your own phone number, displaying your business name, avatar, and branding to buyers.",
    },
    {
      q: "Can Bravik AI recommend properties from my inventory?",
      a: "Yes. That is the core capability. You upload your active property listings (including location, price, configuration, carpet area, and photos and videos) to your dashboard. When a buyer mentions their requirements, Bravik AI's matching engine queries your listings and recommends exact matches.",
    },
    {
      q: "Can Bravik AI invent or recommend properties outside my inventory?",
      a: "No. Bravik AI adheres to strict deterministic guardrails. The AI model handles conversation and natural language extraction only. The backend matchingService is authoritative and strictly constrained to your verified database listings. If you do not have a match, Bravik AI informs the buyer and records their requirement for you to review.",
    },
    {
      q: "Can I manage my leads and follow up myself?",
      a: "Yes. Your dashboard lists leads with their requirements and status. When a buyer asks for a site visit or a call, the bot stops replying so you can contact them yourself.",
    },
    {
      q: "Does Bravik AI replace the real estate dealer?",
      a: "Not at all. Real estate deals are closed on personal relationships, trust, site visits, and negotiation. Bravik AI acts as your 24/7 digital sales assistant that eliminates repetitive initial qualification and helps you lose fewer buyers to delayed replies.",
    },
    {
      q: "How do I get started?",
      a: "Sign in with your phone number via secure OTP, add your initial property inventory to your catalog, and connect your WhatsApp Business account through Meta's supported onboarding flow.",
    },
  ];

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <Box component="section" id="faq" className="pf-section">
      <Box className="pf-container-narrow">
        {/* Section Header */}
        <Reveal>
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <div className="pf-eyebrow">
              <span className="pf-eyebrow-dot" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="pf-heading-lg">
              Everything you need to know.
            </h2>
            <p
              className="pf-body-lead"
              style={{ margin: "0 auto", textAlign: "center" }}
            >
              Clear answers regarding Bravik AI&apos;s architecture, Meta WhatsApp
              integration, and dealer data privacy.
            </p>
          </Box>
        </Reveal>

        {/* Accordion List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <Reveal key={faq.q} delayMs={idx * 40}>
                <Box
                  sx={{
                    background: "var(--pf-bg-surface)",
                    border: isOpen
                      ? "1px solid var(--pf-border-emerald)"
                      : "1px solid var(--pf-border-subtle)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <button
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      padding: "20px 24px",
                      background: "transparent",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        color: isOpen ? "#0e0f2e" : "#334155",
                        transition: "color 0.18s ease",
                      }}
                    >
                      {faq.q}
                    </span>
                    <Box
                      sx={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                        color: isOpen ? "#4338ca" : "#526072",
                        display: "flex",
                        alignItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <KeyboardArrowDownIcon sx={{ fontSize: 22 }} />
                    </Box>
                  </button>

                  {isOpen && (
                    <Box
                      sx={{
                        px: 3,
                        pb: 3,
                        pt: 0,
                        color: "#526072",
                        fontSize: "0.92rem",
                        lineHeight: 1.65,
                        borderTop: "1px solid rgba(23, 23, 84, 0.04)",
                      }}
                      className="pf-animate-fade-in"
                    >
                      {faq.a}
                    </Box>
                  )}
                </Box>
              </Reveal>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
