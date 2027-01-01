"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BrandMark } from "./BrandMark";

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Platform", href: "#platform" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "The AI Advantage", href: "#ai-advantage" },
    { label: "Why Bravik AI", href: "#why-bravik" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        height: "var(--pf-nav-height)",
        display: "flex",
        alignItems: "center",
        transition: "all 0.25s ease-in-out",
        backgroundColor: scrolled ? "rgba(251, 251, 255, 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(23, 23, 84, 0.08)"
          : "1px solid transparent",
        px: { xs: 2.5, md: 4 },
      }}
    >
      <Box
        sx={{
          maxWidth: "1240px",
          margin: "0 auto",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <BrandMark size={38} />
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <span
                style={{
                  fontSize: "1.28rem",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#0e0f2e",
                }}
              >
                Bravik <span style={{ color: "#4338ca" }}>AI</span>
              </span>
            </Box>
          </Box>
        </Link>

        {/* Desktop Nav Links */}
        <Box
          component="nav"
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 3.5,
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: "#526072",
                fontSize: "0.92rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 0.18s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0e0f2e")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#526072")}
            >
              {link.label}
            </a>
          ))}
        </Box>

        {/* Right CTA Actions */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 2,
          }}
        >
          <Link
            href="/login"
            style={{
              color: "#334155",
              fontSize: "0.92rem",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              transition: "all 0.18s ease",
            }}
          >
            Log In
          </Link>
          <Link
            href="/login"
            className="pf-btn-primary"
            style={{ padding: "9px 20px", fontSize: "0.88rem" }}
          >
            <span>Get Started</span>
            <ArrowForwardIcon sx={{ fontSize: 16 }} />
          </Link>
        </Box>

        {/* Mobile Hamburger Toggle */}
        <IconButton
          sx={{
            display: { xs: "flex", md: "none" },
            color: "#334155",
          }}
          onClick={() => setMobileOpen(true)}
          aria-label="Open Navigation Menu"
        >
          <MenuIcon />
        </IconButton>

        {/* Mobile Slide-in Drawer */}
        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{
            "& .MuiDrawer-paper": {
              width: "280px",
              backgroundColor: "#f7f8fd",
              borderLeft: "1px solid rgba(23, 23, 84, 0.1)",
              p: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 4,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <BrandMark size={32} />
                <span
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: "#0e0f2e",
                  }}
                >
                  Bravik <span style={{ color: "#4338ca" }}>AI</span>
                </span>
              </Box>
              <IconButton
                onClick={() => setMobileOpen(false)}
                sx={{ color: "#526072" }}
                aria-label="Close Navigation Menu"
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Box
              component="nav"
              sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    color: "#334155",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                    textDecoration: "none",
                    padding: "6px 0",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mt: 4 }}>
            <Button
              component={Link}
              href="/login"
              variant="outlined"
              fullWidth
              sx={{
                color: "#334155",
                borderColor: "rgba(23, 23, 84, 0.15)",
                textTransform: "none",
                fontWeight: 600,
                py: 1.2,
                "&:hover": {
                  borderColor: "rgba(23, 23, 84, 0.3)",
                  backgroundColor: "rgba(23, 23, 84, 0.04)",
                },
              }}
            >
              Log In
            </Button>
            <Button
              component={Link}
              href="/login"
              variant="contained"
              fullWidth
              endIcon={<ArrowForwardIcon />}
              sx={{
                background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                textTransform: "none",
                fontWeight: 600,
                py: 1.2,
                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.35)",
              }}
            >
              Get Started
            </Button>
          </Box>
        </Drawer>
      </Box>
    </Box>
  );
}
