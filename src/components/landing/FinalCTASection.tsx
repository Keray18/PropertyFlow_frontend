"use client";

import React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { Reveal } from "./animations";

export default function FinalCTASection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2.5, md: 4 },
        position: "relative",
        zIndex: 1,
      }}
    >
      <Box className="pf-container-narrow">
        <Reveal>
          <Box
            sx={{
              position: "relative",
              borderRadius: "24px",
              background:
                "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(255, 253, 249, 0.95) 50%, rgba(255, 253, 249, 0.98) 100%)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              p: { xs: 4, sm: 6, md: 8 },
              textAlign: "center",
              boxShadow: "0 25px 60px -15px rgba(120, 83, 40, 0.144)",
              overflow: "hidden",
            }}
          >
            {/* Ambient emerald background glow */}
            <Box
              sx={{
                position: "absolute",
                top: "-40%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "500px",
                height: "350px",
                background:
                  "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div className="pf-eyebrow">
              <span className="pf-eyebrow-dot" />
              <span>YOUR NEXT BUYER IS ABOUT TO MESSAGE</span>
            </div>

            <h2
              className="pf-heading-lg"
              style={{
                maxWidth: "680px",
                margin: "0 auto 20px auto",
              }}
            >
              Don&apos;t let the next enquiry go cold.
            </h2>

            <p
              className="pf-body-lead"
              style={{
                margin: "0 auto 36px auto",
                textAlign: "center",
                maxWidth: "580px",
              }}
            >
              We&apos;re here to help you answer more buyers and follow up on
              more of them, so your numbers can grow.
            </p>

            {/* CTAs */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                flexWrap: "wrap",
                mb: 4,
              }}
            >
              <Link
                href="/login"
                className="pf-btn-primary"
                style={{ padding: "14px 34px", fontSize: "1rem" }}
              >
                <span>Stop Losing Leads</span>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Link>

              <Link
                href="/login"
                className="pf-btn-secondary"
                style={{ padding: "14px 30px", fontSize: "1rem" }}
              >
                <span>Log In</span>
              </Link>
            </Box>

            {/* Trust Assurances */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: { xs: 2, sm: 3 },
                flexWrap: "wrap",
                pt: 2,
                borderTop: "1px solid rgba(120, 83, 40, 0.08)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: "#047857" }} />
                <span style={{ fontSize: "0.82rem", color: "#3f4b5c" }}>
                  Hindi, English &amp; Hinglish
                </span>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: "#047857" }} />
                <span style={{ fontSize: "0.82rem", color: "#3f4b5c" }}>
                  Official Meta Cloud API
                </span>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: "#047857" }} />
                <span style={{ fontSize: "0.82rem", color: "#3f4b5c" }}>
                  100% Private Dealer Inventory
                </span>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}
