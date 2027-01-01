"use client";

import React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid rgba(120, 83, 40, 0.08)",
        background: "#fdf3e7",
        pt: 8,
        pb: 6,
        px: { xs: 2.5, md: 4 },
        position: "relative",
        zIndex: 1,
      }}
    >
      <Box className="pf-container">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.6fr 1fr 1fr 1.2fr" },
            gap: { xs: 4, md: 6 },
            mb: 6,
          }}
        >
          {/* Brand Column */}
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                mb: 2,
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                }}
              >
                <WhatsAppIcon sx={{ fontSize: 20 }} />
              </Box>
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#1f2937",
                }}
              >
                Prop<span style={{ color: "#047857" }}>Flow</span>
              </span>
            </Box>

            <p
              style={{
                fontSize: "0.88rem",
                color: "#526072",
                lineHeight: 1.6,
                maxWidth: 360,
                margin: "0 0 16px 0",
              }}
            >
              The AI-powered WhatsApp sales assistant engineered for real-estate
              dealers and property consultants.
            </p>

            <span
              style={{
                fontSize: "0.78rem",
                color: "#64748b",
                display: "block",
              }}
            >
              Your WhatsApp • Your Properties • Your AI Sales Team
            </span>
          </Box>

          {/* Navigation Column */}
          <Box>
            <h4
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#111827",
                marginBottom: "16px",
              }}
            >
              Navigation
            </h4>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                { label: "Platform Overview", href: "#platform" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "The AI Advantage", href: "#ai-advantage" },
                { label: "Why PropFlow", href: "#why-propflow" },
                { label: "Frequently Asked Questions", href: "#faq" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    color: "#526072",
                    fontSize: "0.88rem",
                    textDecoration: "none",
                    transition: "color 0.18s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#111827")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#526072")}
                >
                  {link.label}
                </a>
              ))}
            </Box>
          </Box>

          {/* Portal & Legal Column */}
          <Box>
            <h4
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#111827",
                marginBottom: "16px",
              }}
            >
              Dealer Access &amp; Legal
            </h4>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Link
                href="/login"
                style={{
                  color: "#526072",
                  fontSize: "0.88rem",
                  textDecoration: "none",
                  transition: "color 0.18s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#526072")}
              >
                Dealer Log In
              </Link>
              <Link
                href="/login"
                style={{
                  color: "#526072",
                  fontSize: "0.88rem",
                  textDecoration: "none",
                  transition: "color 0.18s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#526072")}
              >
                Register Account
              </Link>
              <Link
                href="/privacy"
                style={{
                  color: "#526072",
                  fontSize: "0.88rem",
                  textDecoration: "none",
                  transition: "color 0.18s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#526072")}
              >
                Privacy Policy
              </Link>
            </Box>
          </Box>

          {/* Registered Enterprise Column */}
          <Box>
            <h4
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#111827",
                marginBottom: "16px",
              }}
            >
              Registered Enterprise
            </h4>
            <address
              style={{
                fontStyle: "normal",
                fontSize: "0.88rem",
                lineHeight: 1.6,
                color: "#526072",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <strong style={{ color: "#1f2937" }}>PropertyFlow</strong>
              <span>
                Park View Apartment Phase - 1,
                <br />
                Gandhi Nagar, Ghaziabad
              </span>
              <a
                href="tel:+919650856160"
                style={{ color: "#047857", textDecoration: "none" }}
              >
                +91 96508 56160
              </a>
            </address>
          </Box>
        </Box>

        {/* Bottom copyright line */}
        <Box
          sx={{
            pt: 4,
            borderTop: "1px solid rgba(120, 83, 40, 0.05)",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
            © {currentYear} PropFlow. All rights reserved. Built for professional
            real-estate dealers.
          </span>
          <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
            Meta WhatsApp Cloud API Integration
          </span>
        </Box>
      </Box>
    </Box>
  );
}
