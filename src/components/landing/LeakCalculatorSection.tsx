"use client";

import React, { useState } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Reveal } from "./animations";

// Average weeks in a month
const WEEKS_PER_MONTH = 52 / 12;

function Slider({
  id,
  label,
  value,
  min,
  max,
  suffix = "",
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <Box sx={{ mb: 3.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1 }}>
        <label htmlFor={id} style={{ fontSize: "0.92rem", color: "#3f4b5c" }}>
          {label}
        </label>
        <strong style={{ color: "#1f2937", whiteSpace: "nowrap" }}>
          {value}
          {suffix}
        </strong>
      </Box>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "#047857", cursor: "pointer" }}
      />
    </Box>
  );
}

export default function LeakCalculatorSection() {
  const [enquiries, setEnquiries] = useState(30);
  const [missedShare, setMissedShare] = useState(25);

  const missedPerMonth = Math.round((enquiries * missedShare * WEEKS_PER_MONTH) / 100);

  return (
    <Box component="section" id="leak-check" className="pf-section">
      <Box className="pf-container-narrow">
        <Reveal>
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <div className="pf-eyebrow">
              <span className="pf-eyebrow-dot" />
              <span>CHECK YOUR LEAD LEAK</span>
            </div>
            <h2 className="pf-heading-lg">How many buyers are you leaving waiting?</h2>
            <p className="pf-body-lead" style={{ margin: "0 auto", textAlign: "center" }}>
              Use your own numbers. Kitne buyers ko time pe jawab nahi mil raha?
            </p>
          </Box>

          <Box
            className="pf-card"
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
              gap: { xs: 2, md: 5 },
              p: { xs: 3, md: 5 },
            }}
          >
            <Box>
              <Slider
                id="pf-enquiries"
                label="WhatsApp enquiries you get in a week"
                value={enquiries}
                min={5}
                max={200}
                onChange={setEnquiries}
              />
              <Slider
                id="pf-missed"
                label="Share that gets a late reply or none"
                value={missedShare}
                min={0}
                max={100}
                suffix="%"
                onChange={setMissedShare}
              />
              <p style={{ fontSize: "0.78rem", color: "#64748b", margin: 0 }}>
                An estimate from the figures you choose, not industry data.
              </p>
            </Box>

            <Box
              sx={{
                textAlign: "center",
                borderRadius: "14px",
                background: "rgba(239, 68, 68, 0.07)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
                p: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <output
                htmlFor="pf-enquiries pf-missed"
                aria-live="polite"
                style={{ fontSize: "3.4rem", fontWeight: 800, color: "#dc2626", lineHeight: 1 }}
              >
                {missedPerMonth}
              </output>
              <p style={{ color: "#1f2937", fontWeight: 600, margin: "12px 0 4px" }}>
                buyers a month left waiting
              </p>
              <p style={{ color: "#526072", fontSize: "0.85rem", margin: "0 0 20px" }}>
                Each one can message the next dealer.
              </p>
              <Link href="/login" className="pf-btn-primary">
                <span>Stop the leak</span>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Link>
            </Box>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}
