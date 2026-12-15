import Link from "next/link";
import { LegalContact } from "@/components/LegalContact";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/company";
import { pageMeta } from "@/lib/seo";
import { emailForms, gaId, turnstileSiteKey } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy Policy",
  "How ALBARIQ ALSAMA TECHNICAL SERVICES CO. collects, uses and protects personal information sent through this website.",
  "/privacy-policy",
);

/* This text describes what the code really does. If you add a tool that collects data, update it here. */
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy"
      intro="What we collect through this website, why we collect it and the choices you have."
      updated="15 December 2026"
    >
      <h2>Who is responsible</h2>
      <p>
        {company.name}, {company.address ?? company.location}, decides how the personal information described here
        is used. We handle it with regard to UAE law, including Federal Decree-Law No. 45 of 2021 on the
        Protection of Personal Data.
      </p>

      <h2>Information we collect</h2>
      <p>We collect the information you choose to send us:</p>
      <ul>
        <li>
          <strong>Service requests:</strong> your name, company name, email address, mobile number, the service
          and location, and your message.
        </li>
        <li>
          <strong>Job applications:</strong> your name, email address, mobile number, current location, trade,
          experience and the CV you {emailForms ? "attach" : "send us"}.
        </li>
        <li>
          <strong>Calls and WhatsApp:</strong> your number and what you tell us.
        </li>
      </ul>
      <p>
        {emailForms &&
          "When you submit a form, our server uses your IP address for a short time to limit repeated submissions. "}
        Our hosting provider may keep standard technical logs, which can include IP addresses.
      </p>
      <p>
        Please do not send passport copies, Emirates ID copies, bank details or health information through this
        website.
      </p>

      <h2>How form information is handled</h2>
      <p>
        {emailForms
          ? "Forms travel to this website over an encrypted connection, and the website passes them to our company by email. The website does not keep a database of requests, applications or CVs."
          : "Our forms do not send anything to this website. They prepare a message on your own device and open WhatsApp, where you decide whether to send it. We receive what you send in that chat."}
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To reply to your request, arrange visits and prepare quotations</li>
        <li>To carry out and follow up work you have approved</li>
        <li>To consider job applications</li>
        <li>To protect the website from spam and misuse</li>
        <li>To meet legal and accounting duties</li>
      </ul>
      <p>We do not sell personal information, and we do not use it for unrelated marketing without asking you.</p>

      <h2>Third-party services</h2>
      <ul>
        <li>
          {emailForms ? (
            <>
              <strong>Hosting and email providers</strong> process information so that the website and our email work.
            </>
          ) : (
            <>
              <strong>Our hosting provider</strong> processes technical information so that the website works.
            </>
          )}
        </li>
        <li>
          <strong>WhatsApp</strong> handles messages you send there under its own privacy policy.
        </li>
        {company.mapEmbedUrl && (
          <li>
            <strong>Google Maps</strong> loads only when you choose to show the map. Google then receives technical
            information such as your IP address.
          </li>
        )}
        {gaId && (
          <li>
            <strong>Google Analytics</strong> runs only if you accept analytics cookies. It measures visits and page
            use.
          </li>
        )}
        {turnstileSiteKey && (
          <li>
            <strong>Cloudflare Turnstile</strong> checks that forms are sent by people. It processes technical
            information about your browser.
          </li>
        )}
      </ul>
      <p>Some of these providers may process information outside the UAE.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries and applications for as long as they are needed for the purpose you sent them, and longer
        where the law requires records to be kept. You can ask us to delete your information sooner.
      </p>

      <h2>How we protect it</h2>
      <p>
        We use encrypted connections{emailForms && ", spam controls and checks on uploaded files"}, and limit access
        to people who need the information. No online service can be completely secure, so please share only what is needed.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask what information we hold about you, and ask us to correct it, delete it or stop using it. We may
        need to confirm your identity first. Cookie choices are explained in our{" "}
        <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Contact for privacy questions</h2>
      <LegalContact about="your personal information" />
    </LegalPage>
  );
}
