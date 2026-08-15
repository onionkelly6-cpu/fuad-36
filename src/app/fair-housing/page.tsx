import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Fair Housing Statement",
  description: "Chesterfield Homes' commitment to equal housing opportunity and fair housing law.",
};

export default function FairHousingPage() {
  return (
    <LegalLayout title="Fair Housing Statement" updated="July 20, 2026">
      <LegalSection title="Our Commitment">
        <p>
          Chesterfield Homes is committed to compliance with all federal, state, and local fair
          housing laws. We do not discriminate on the basis of race, color, religion, sex,
          disability, familial status, national origin, or any other characteristic protected by
          applicable law.
        </p>
      </LegalSection>

      <LegalSection title="What the Law Requires">
        <p>
          Under the federal Fair Housing Act, it is illegal to discriminate against any person
          because of race, color, religion, sex, disability, familial status, or national origin
          in:
        </p>
        <ul className="ml-5 list-disc">
          <li>The sale, rental, or financing of housing</li>
          <li>The provision of real estate brokerage services</li>
          <li>Appraising a property&apos;s value</li>
        </ul>
        <p>
          It is also illegal to advertise or make any statement that indicates a preference,
          limitation, or discrimination based on any protected class. Every property listed on
          this site is available on an equal opportunity basis.
        </p>
      </LegalSection>

      <LegalSection title="Filing a Complaint">
        <p>
          If you believe you have experienced housing discrimination, you can file a complaint
          with the U.S. Department of Housing and Urban Development (HUD) at{" "}
          <a
            href="https://www.hud.gov/fairhousing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-ink underline hover:text-gold"
          >
            hud.gov/fairhousing
          </a>{" "}
          or by calling 1-800-669-9777.
        </p>
      </LegalSection>

      <LegalSection title="Questions">
        <p>
          If you have questions about our fair housing policy, contact us through our{" "}
          <a href="/contact" className="text-gold-ink underline hover:text-gold">
            contact page
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
