import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { business, EmailLink } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Data Deletion — Bravik AI",
  description: "How dealers and buyers can ask Bravik AI to delete their data.",
};

export default function DataDeletionPage() {
  return (
    <LegalPage title="Data Deletion" updated="2 January 2027">
      <p>
        Dealers and buyers can ask {business.name} to delete their data from Bravik AI. Requests are
        handled by us, not automatically.
      </p>

      <h2>How to request deletion</h2>
      <p>
        Email <EmailLink /> with the subject &quot;Data deletion request&quot;.
      </p>
      <h3>If you are a dealer</h3>
      <p>Include your name, business name and the WhatsApp number registered with Bravik AI.</p>
      <h3>If you are a buyer</h3>
      <p>
        Include the WhatsApp number you messaged from and, if you know it, the name or number of the
        dealer you contacted. You can also ask that dealer to request deletion.
      </p>
      <p>
        We may ask you to confirm that the number is yours before deleting anything. Disconnecting
        your WhatsApp number or removing Bravik AI&apos;s access in Meta stops the connection, but
        does not by itself delete your data. Send us a request too.
      </p>

      <h2>What gets deleted</h2>
      <h3>For a dealer</h3>
      <ul>
        <li>Your account and business details.</li>
        <li>Your WhatsApp connection details, including the access token.</li>
        <li>Your property listings, including owner contact details, photos and videos.</li>
        <li>Leads, buyer conversations and unsent messages held for your account.</li>
        <li>Your settings and activity records.</li>
      </ul>
      <h3>For a buyer</h3>
      <ul>
        <li>Your name, phone number and property requirements saved as leads.</li>
        <li>Your conversation history with the assistant.</li>
        <li>Unsent messages and activity records that identify you.</li>
      </ul>

      <h2>What is kept, and why</h2>
      <ul>
        <li>
          <strong>Records the law requires us to keep.</strong> We keep only what is required, for as
          long as it is required.
        </li>
        <li>
          <strong>Server logs and backups.</strong> These can contain phone numbers, IP addresses and
          short extracts of messages. A deletion request does not remove individual entries from
          them.
        </li>
        <li>
          <strong>Copies outside our control.</strong> Messages remain in WhatsApp chats on the
          dealer&apos;s and buyer&apos;s devices. Meta, our AI providers and other service providers
          may keep data under their own terms. A dealer may also hold their own copy of your details,
          so ask them directly.
        </li>
      </ul>

      <h2>Timeline</h2>
      <ul>
        <li>We complete deletion requests within 90 days of receiving them.</li>
        <li>
          If a dealer leaves without asking for deletion, we delete their data one year after they
          leave.
        </li>
      </ul>

      <h2>Questions and complaints</h2>
      <p>
        Write to <EmailLink /> or call {business.phone}. Our address is {business.address}. See also
        our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
