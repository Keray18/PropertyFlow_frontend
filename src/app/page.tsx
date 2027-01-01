import type { Metadata } from "next";
import LandingClient from "./LandingClient";

export const metadata: Metadata = {
  title: "Bravik AI — Stop Losing Property Buyers on WhatsApp",
  description:
    "Missing property enquiries while you're busy? Bravik AI replies on WhatsApp, matches your listings and saves the lead. For dealers in Noida, Gurugram, Delhi and Chandigarh.",
  keywords: [
    "real estate sales assistant",
    "whatsapp real estate bot",
    "property dealer CRM",
    "whatsapp property enquiries",
    "buyer lead qualification",
    "real estate inventory matching",
  ],
  openGraph: {
    title: "Bravik AI — Stop Losing Property Buyers on WhatsApp",
    description:
      "A late reply can send your buyer to the next dealer. Bravik AI answers, matches your listings and saves the lead.",
    type: "website",
    siteName: "Bravik AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bravik AI — Stop Losing Property Buyers on WhatsApp",
    description:
      "Buyers are messaging while you're on a site visit. Stop losing them.",
  },
};

export default function HomePage() {
  return <LandingClient />;
}
