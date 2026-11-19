import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/legal-layout";
import { offices } from "@/lib/data/offices";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern your use of the Home Heaven website.",
};

export default function TermsPage() {
  const office = offices[0];

  return (
    <LegalLayout title="Terms of Service" updated="July 20, 2026">
      <LegalSection title="Agreement to Terms">
        <p>
          By using this website, you agree to these terms. If you don&apos;t agree, please
          don&apos;t use the site. We may update these terms from time to time; continuing to use
          the site after changes means you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Using This Site">
        <p>
          This site is provided for personal, non-commercial use to browse listings, learn about
          our agents, and get in touch with our team. You agree not to misuse the site, including
          attempting to disrupt it, scrape it at scale, or use it for any unlawful purpose.
        </p>
      </LegalSection>

      <LegalSection title="Listing Information">
        <p>
          We work to keep property listings, pricing, and availability accurate, but real estate
          information changes quickly and may be out of date, incomplete, or contain errors.
          Listings are not a guarantee of price, availability, or terms. Please confirm details
          with an agent before making decisions.
        </p>
      </LegalSection>

      <LegalSection title="Fair Housing">
        <p>
          All properties on this site are offered in compliance with fair housing laws. See our{" "}
          <a href="/fair-housing" className="text-gold-ink underline hover:text-gold">
            Fair Housing Statement
          </a>{" "}
          for details.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual Property">
        <p>
          The text, photos, and design on this site belong to Home Heaven or our
          licensors and may not be copied or reused without permission, other than for personal,
          non-commercial reference (for example, saving a listing to look at later).
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Links">
        <p>
          This site links to third-party services, such as map directions and social media. We
          don&apos;t control those sites and aren&apos;t responsible for their content or
          practices.
        </p>
      </LegalSection>

      <LegalSection title="No Warranty; Limitation of Liability">
        <p>
          This site is provided &quot;as is&quot; without warranties of any kind. To the extent
          permitted by law, Home Heaven is not liable for any damages arising from your
          use of, or inability to use, this site or the information on it.
        </p>
      </LegalSection>

      <LegalSection title="Governing Law">
        <p>These terms are governed by the laws of the State of California, without regard to its conflict-of-law rules.</p>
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
