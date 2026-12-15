import { PageHero } from "@/components/Blocks";
import { ContactList } from "@/components/ContactList";
import { Icon } from "@/components/Icon";
import { MapBlock } from "@/components/MapBlock";
import { RequestForm } from "@/components/RequestForm";
import { company } from "@/data/company";
import { pageMeta } from "@/lib/seo";
import { telHref, turnstileSiteKey, whatsappHref } from "@/lib/site";

export const metadata = pageMeta(
  "Contact Us: Request a Service in Dubai",
  "Contact ALBARIQ ALSAMA TECHNICAL SERVICES CO. in Dubai to request AC, plumbing, carpentry or maintenance work. Send the form, call or use WhatsApp.",
  "/contact",
);

export default function Contact() {
  return (
    <>
      <PageHero
        trail={[{ name: "Contact Us", path: "/contact" }]}
        title="Contact us"
        intro="Request a service, ask for a quotation or check whether we can help with your property."
      >
        {company.whatsapp && (
          <a
            href={whatsappHref(company.whatsapp, "Hello, I would like to ask about a service.")}
            className="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" size={20} />
            WhatsApp us
          </a>
        )}
        {company.phone && (
          <a href={telHref(company.phone)} className="button button--outline">
            <Icon name="phone" size={20} />
            Call {company.phone}
          </a>
        )}
      </PageHero>

      <section className="section" id="request">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2 style={{ marginBottom: 28, fontSize: "1.5rem" }}>{company.name}</h2>
            <ContactList full />
          </div>
          <div>
            <h2 style={{ marginBottom: 28 }}>Request a service</h2>
            <RequestForm siteKey={turnstileSiteKey} />
          </div>
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="map-title">
        <div className="wrap">
          <h2 id="map-title" style={{ marginBottom: 28 }}>
            Find us
          </h2>
          <MapBlock url={company.mapEmbedUrl} place={company.address ?? company.location} exact={Boolean(company.address)} />
        </div>
      </section>
    </>
  );
}
