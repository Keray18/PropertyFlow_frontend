import React from "react";
import { Space_Grotesk } from "next/font/google";
import "@/app/landing.css";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingFooter from "@/components/landing/LandingFooter";
import styles from "./LegalPage.module.css";

const displayFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const business = {
  name: "Bravik Technologies",
  address:
    "LG-2, Park View Apartment Phase-1, Gandhi Nagar, Ghaziabad, Uttar Pradesh, Pin 201001",
  email: "support@bravikprop.in",
  phone: "+91 96508 56160",
};

export function EmailLink() {
  return <a href={`mailto:${business.email}`}>{business.email}</a>;
}

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`pf-landing-root ${styles.page} ${displayFont.variable}`}>
      <LandingNavbar />
      <main className={styles.main}>
        <article className={styles.card}>
          <h1 className="pf-heading-lg">{title}</h1>
          <p className={styles.updated}>Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <LandingFooter />
    </div>
  );
}
