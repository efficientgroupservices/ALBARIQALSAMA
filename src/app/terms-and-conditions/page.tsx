import Link from "next/link";
import { LegalContact } from "@/components/LegalContact";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Terms & Conditions",
  "Terms for using the ALBARIQ ALSAMA TECHNICAL SERVICES CO. website, sending service enquiries and receiving quotations in Dubai, UAE.",
  "/terms-and-conditions",
);

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      intro="These terms cover this website and the enquiries you send through it."
      updated="15 December 2026"
    >
      <h2>Using this website</h2>
      <p>
        This website is operated by {company.name}, {company.address ?? company.location}. You may use it for lawful
        purposes. Do not try to disrupt it, gain unauthorised access or send false or harmful content.
      </p>
      <p>
        Service descriptions are general information. Photographs are illustrative and may not show our staff or
        completed projects.
      </p>

      <h2>Service enquiries</h2>
      <p>
        Sending a form, message or call is a request for information. It does not create a contract, and we may
        decline work that is outside our licensed activities, our capacity or safe working conditions.
      </p>

      <h2>Quotations</h2>
      <p>
        A quotation is based on the details available when it is prepared. It states the scope, price, exclusions and
        validity period. If site conditions or your requirements change, we will agree a revised quotation with you
        before doing the additional work.
      </p>

      <h2>Service arrangements</h2>
      <p>
        An agreement for services begins when you accept our quotation in writing, or sign a separate contract. That
        document governs the work. If it differs from these terms, the quotation or contract applies.
      </p>
      <p>
        Services are provided as technical work managed by our company. Nothing on this website is an offer of
        regulated manpower supply or temporary employment services.
      </p>

      <h2>Customer responsibilities</h2>
      <ul>
        <li>Give accurate information about the property and the work needed</li>
        <li>Arrange access, and the building approvals or permits that are your responsibility</li>
        <li>Tell us about known hazards, concealed services or earlier faults</li>
        <li>Provide water, electricity and a reasonably clear work area</li>
        <li>Check the work at handover and report concerns promptly</li>
      </ul>

      <h2>Payment</h2>
      <p>Payment terms are set out in each quotation or contract. No prices or payment terms are offered on this website.</p>

      <h2>Limitation of liability</h2>
      <p>
        We take care to keep this website accurate and available, but do not guarantee that it will be free of errors
        or interruptions. To the extent UAE law allows, we are not liable for loss caused only by relying on general
        information on this website. Responsibility for services is set out in the quotation or contract. Nothing here
        limits liability that cannot be limited by law.
      </p>

      <h2>Content and links</h2>
      <p>
        The text, layout and company name may not be copied for commercial use without permission. Photographs belong
        to their respective owners. We are not responsible for the content of other websites we link to.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">privacy policy</Link> explains how we handle personal information.
      </p>

      <h2>Applicable law</h2>
      <p>
        These terms are governed by the federal laws of the United Arab Emirates and the laws applied in the Emirate
        of Dubai. The Dubai Courts have jurisdiction over disputes, unless the law or a signed contract says otherwise.
      </p>

      <h2>Changes and questions</h2>
      <p>We may update these terms. The date below shows the latest version.</p>
      <LegalContact about="these terms" />
    </LegalPage>
  );
}
