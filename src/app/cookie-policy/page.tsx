import { CookieButton } from "@/components/Consent";
import { LegalContact } from "@/components/LegalContact";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/data/company";
import { pageMeta } from "@/lib/seo";
import { gaId, turnstileSiteKey } from "@/lib/site";

export const metadata = pageMeta(
  "Cookie Policy",
  "Which cookies and browser storage the ALBARIQ ALSAMA TECHNICAL SERVICES CO. website uses, and how to change your choice.",
  "/cookie-policy",
);

export default function Cookies() {
  return (
    <LegalPage
      title="Cookie policy"
      path="/cookie-policy"
      intro="Cookies are small files a website can save in your browser. This page lists what we use."
      updated="15 December 2026"
    >
      <h2>Essential cookies</h2>
      <p>
        Our own pages and forms work without setting cookies.
        {gaId && " We save one item in your browser storage, called cookie-choice, to remember your cookie preference."}
        {turnstileSiteKey &&
          " Our spam protection, Cloudflare Turnstile, may use strictly necessary cookies when a form is loaded."}
      </p>

      <h2>Analytics cookies</h2>
      {gaId ? (
        <>
          <p>
            If you accept, Google Analytics sets cookies that help us see how many people visit and which pages they
            use. Nothing is loaded from Google Analytics before you accept.
          </p>
          <ul>
            <li>
              <strong>_ga</strong> tells visitors apart. It lasts up to two years.
            </li>
            <li>
              <strong>_ga_ followed by an ID</strong> keeps the state of a visit. It lasts up to two years.
            </li>
          </ul>
        </>
      ) : (
        <p>We do not use analytics cookies at present.</p>
      )}

      <h2>Marketing cookies</h2>
      <p>We do not use marketing or advertising cookies.</p>

      {company.mapEmbedUrl && (
        <>
          <h2>Google Maps</h2>
          <p>
            The map on our website loads only when you choose to show it. Google may then set its own cookies.
          </p>
        </>
      )}

      <h2>Your cookie preferences</h2>
      {gaId ? (
        <>
          <p>You can accept or decline analytics cookies, and change your mind at any time.</p>
          <p>
            <CookieButton className="button button--outline" />
          </p>
        </>
      ) : (
        <p>
          There are no optional cookies to choose from. If we add any, we will ask for your consent first and update
          this page.
        </p>
      )}
      <p>You can also block or delete cookies in your browser settings.</p>

      <h2>Questions</h2>
      <LegalContact about="cookies" />
    </LegalPage>
  );
}
