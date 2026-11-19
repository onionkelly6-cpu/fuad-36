import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/legal-layout";
import { offices } from "@/lib/data/offices";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Home Heaven collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  const office = offices[0];

  return (
    <LegalLayout title="Privacy Policy" updated="July 20, 2026">
      <LegalSection title="Overview">
        <p>
          This policy explains what information Home Heaven (&quot;we,&quot;
          &quot;us&quot;) collects through this website, how we use it, and the choices you have.
          It applies only to this website, not to conversations, showings, or paperwork that
          happen outside it.
        </p>
      </LegalSection>

      <LegalSection title="Information You Provide">
        <p>We collect information you choose to give us through the site&apos;s forms:</p>
        <ul className="ml-5 list-disc">
          <li>
            <strong className="text-foreground">Contact and inquiry forms</strong> (on the
            Contact page, property listing pages, and agent profiles): your name, email address,
            and your message.
          </li>
          <li>
            <strong className="text-foreground">Newsletter signup</strong>: your email address.
          </li>
        </ul>
        <p>
          Submitted forms are sent by email to our team using Resend, a third-party email
          delivery service, so that an agent can respond to you. We do not currently use a
          separate email marketing platform to manage a subscriber list; newsletter signups are
          simply forwarded to us as a notification.
        </p>
      </LegalSection>

      <LegalSection title="Information Stored Only in Your Browser">
        <p>
          When you save a property using the heart icon, that selection is stored in your
          browser&apos;s local storage. It stays on your device, is never sent to our servers, and
          is cleared if you clear your browser data.
        </p>
      </LegalSection>

      <LegalSection title="Automatically Collected Information">
        <p>
          This site may use Vercel Analytics to understand aggregate traffic, such as which pages
          are viewed. It is cookieless and does not collect personally identifiable information
          or track you across other websites. We do not otherwise use tracking cookies or
          advertising pixels on this site.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Your Information">
        <ul className="ml-5 list-disc">
          <li>To respond to inquiries and connect you with the right agent</li>
          <li>To send occasional listing and market updates, if you signed up for them</li>
          <li>To understand how visitors use the site so we can improve it</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </LegalSection>

      <LegalSection title="Data Retention">
        <p>
          We keep information submitted through our forms for as long as needed to respond to
          your inquiry and maintain reasonable business records, and delete or anonymize it when
          it&apos;s no longer needed.
        </p>
      </LegalSection>

      <LegalSection title="Your Choices">
        <p>
          You can ask us to access, correct, or delete the information you&apos;ve submitted, or
          unsubscribe from communications, at any time by contacting us using the details below.
        </p>
      </LegalSection>

      <LegalSection title="Children's Privacy">
        <p>This site is not directed at children under 13, and we do not knowingly collect information from them.</p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          We may update this policy from time to time. The &quot;Last updated&quot; date at the
          top of this page reflects the most recent version.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <p>
          {office.address}
          <br />
          <a href={`tel:${office.phone.replace(/[^\d+]/g, "")}`} className="text-gold-ink underline hover:text-gold">
            {office.phone}
          </a>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
