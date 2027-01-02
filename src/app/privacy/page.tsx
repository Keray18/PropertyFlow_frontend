import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { EmailLink } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Bravik AI",
  description: "How Bravik AI collects, uses and protects information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="2 January 2027">
      <h2>1. Introduction</h2>
      <p>
        Bravik AI, operated by Bravik Technologies, is a real-estate dealer platform that allows
        dealers to connect their WhatsApp Business accounts through Meta to process WhatsApp buyer
        enquiries. This Privacy Policy explains how we collect, use, and protect your information
        when you use our services.
      </p>

      <h2>2. Information We Collect</h2>
      <p>When you use Bravik AI, we may process the following types of information:</p>
      <ul>
        <li>
          <strong>Dealer Information:</strong> Business details and contact information provided
          during registration.
        </li>
        <li>
          <strong>Buyer Information:</strong> Phone numbers and profile names of buyers interacting
          via WhatsApp.
        </li>
        <li>
          <strong>Conversations &amp; Data:</strong> Messages, property requirements, and lead
          information generated during WhatsApp interactions.
        </li>
        <li>
          <strong>Meta Integration Data:</strong> Tokens and metadata required to connect and
          maintain the WhatsApp Business integration via Meta.
        </li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>
        We use the collected information exclusively to provide and improve the Bravik AI service.
        Specifically, we use it to:
      </p>
      <ul>
        <li>Respond to buyer enquiries automatically on behalf of the dealer.</li>
        <li>Match buyer property requirements against the dealer&apos;s inventory.</li>
        <li>Manage leads and display analytics in the dealer dashboard.</li>
        <li>Maintain the secure integration with the Meta WhatsApp Cloud API.</li>
      </ul>

      <h2>4. Data Sharing and Protection</h2>
      <p>
        We are committed to protecting your data.{" "}
        <strong>We do not sell personal information to third parties.</strong> We share data with these
        service providers to run the platform:
      </p>
      <ul>
        <li>
          <strong>Meta (WhatsApp):</strong> to send and receive WhatsApp messages and to connect the
          dealer&apos;s account.
        </li>
        <li>
          <strong>Google Gemini:</strong> to generate replies to buyers and to read dealers&apos;
          voice notes. This includes buyer messages, conversation history and property requirements.
        </li>
        <li>
          <strong>Groq:</strong> a backup AI provider that receives the same buyer conversation data
          if Google Gemini is unavailable.
        </li>
        <li>
          <strong>Cloudinary:</strong> to store property photos, videos and documents.
        </li>
        <li>
          <strong>Cloud infrastructure providers:</strong> to host the platform and its databases.
        </li>
      </ul>

      <h2>5. User Rights and Data Deletion</h2>
      <p>
        You have the right to request access to, correction of, or deletion of your personal data. If
        you wish to revoke access or request data deletion, please contact us. Disconnecting your
        WhatsApp number or removing our access in Meta stops the connection but does not delete your
        data. To have it deleted, email us; see our <Link href="/data-deletion">Data Deletion</Link>{" "}
        page.
      </p>

      <h2>6. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy or wish to exercise your data rights,
        please contact the operator at:
      </p>
      <p>
        <strong>Email:</strong> <EmailLink />
      </p>
    </LegalPage>
  );
}
