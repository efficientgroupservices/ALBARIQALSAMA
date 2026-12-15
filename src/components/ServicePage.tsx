import Link from "next/link";
import { company } from "@/data/company";
import { serviceHref, serviceLinks, type Service } from "@/data/services";
import { serviceSchema } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";
import { CallToAction, JsonLd, PageHero, requestHref, ScopeTable } from "./Blocks";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

export function ServicePage({ service: s }: { service: Service }) {
  const path = serviceHref(s.slug);
  const others = serviceLinks.filter((l) => l.href !== path);
  return (
    <>
      <JsonLd data={serviceSchema(s.metaTitle, s.metaDescription, path)} />
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: s.name, path },
        ]}
        title={s.heading}
        intro={s.intro}
        photo={s.photo}
        photoAlt={s.photoAlt}
      >
        <Link href={requestHref(s.formValue)} className="button">
          Request a Service
        </Link>
        {company.whatsapp && (
          <a
            href={whatsappHref(company.whatsapp, `Hello, I would like to ask about ${s.name.toLowerCase()}.`)}
            className="button button--outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" size={20} />
            WhatsApp us
          </a>
        )}
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{s.scopeHeading}</h2>
            <p>{s.scopeIntro}</p>
          </div>
          <ScopeTable rows={s.scope} caption={s.scopeHeading} />
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap split split--even">
          <Photo
            name={s.secondPhoto}
            alt={s.secondPhotoAlt}
            sizes="(max-width: 900px) 100vw, 580px"
            className="photo--wide"
          />
          <div className="prose">
            {s.settings.map((x) => (
              <div key={x.title} className="prose">
                <h2 style={{ fontSize: "1.5rem" }}>{x.title}</h2>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--even" style={{ alignItems: "start" }}>
          <div>
            <h2 style={{ marginBottom: 28 }}>What to include in your request</h2>
            <ul className="ticks">
              {s.tellUs.map((t) => (
                <li key={t}>
                  <Icon name="check" size={20} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ marginBottom: 28 }}>Other services</h2>
            <ul className="rows">
              {others.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="row-link">
                    <strong>{o.name}</strong>
                    <span>{o.summary}</span>
                    <Icon name="arrow" size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallToAction service={s.formValue} />
    </>
  );
}
