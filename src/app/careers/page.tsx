import { PageHero } from "@/components/Blocks";
import { CareersForm } from "@/components/CareersForm";
import { vacancies } from "@/data/vacancies";
import { pageMeta } from "@/lib/seo";
import { emailForms, turnstileSiteKey } from "@/lib/site";

export const metadata = pageMeta(
  "Careers: Technical Jobs in Dubai",
  "Apply to work with ALBARIQ ALSAMA TECHNICAL SERVICES CO. in Dubai. Send your details and CV for AC, plumbing, carpentry and maintenance roles.",
  "/careers",
);

export default function Careers() {
  return (
    <>
      <PageHero
        trail={[{ name: "Careers", path: "/careers" }]}
        title="Join our team"
        intro="If you are a technician, tradesperson or skilled helper, send us your details and CV."
      />
      <section className="section">
        <div className="wrap split">
          <h2>Available technical positions</h2>
          {vacancies.length ? (
            <ul className="rows">
              {vacancies.map((v) => (
                <li key={v.title} className="row">
                  <div>
                    <strong>{v.title}</strong>
                    <span className="note">
                      {v.location}, {v.type}
                    </span>
                  </div>
                  <div className="prose">
                    <p>{v.summary}</p>
                    <ul style={{ paddingLeft: "1.2em", listStyle: "disc" }}>
                      {v.requirements.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="prose">
              <p className="statement">There are no open positions at the moment.</p>
              <p>
                You can still send a general application. Choose your trade in the form below, and we will contact
                you if a suitable role opens.
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="section section--grey" id="apply">
        <div className="wrap split">
          <div className="category__head">
            <h2>Apply</h2>
            <p>
              {emailForms
                ? "Your CV is sent to our team by email. It is not published or stored on this website."
                : "The form prepares a WhatsApp message with your details. You can attach your CV in the chat."}
            </p>
          </div>
          <CareersForm siteKey={turnstileSiteKey} openings={vacancies.map((v) => v.title)} />
        </div>
      </section>
    </>
  );
}
