import Link from "next/link";
import { ArrangementTable, CallToAction, LicenceNote, ProcessList, requestHref } from "@/components/Blocks";
import { ContactList } from "@/components/ContactList";
import { Icon } from "@/components/Icon";
import { MapBlock } from "@/components/MapBlock";
import { Photo } from "@/components/Photo";
import { company } from "@/data/company";
import {
  industries,
  reasons,
  services,
  serviceHref,
  technicalMaintenance,
  visible,
  workforceHref,
  workforceRoles,
} from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Technical Services Company in Dubai",
  "Technical maintenance in Dubai: air conditioning, plumbing, carpentry, flooring and plastering, with hourly technicians for homes, offices and managed buildings.",
  "/",
);

const trades = [
  { name: "Air conditioning", href: "/services/air-conditioning" },
  { name: "Ventilation", href: "/services/air-conditioning" },
  { name: "Plumbing & sanitary", href: "/services/plumbing" },
  { name: "Carpentry", href: "/services/carpentry-building-works" },
  { name: "Wood flooring", href: "/services/carpentry-building-works" },
  { name: "Plastering", href: "/services/carpentry-building-works" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <h1>Reliable Technical Maintenance &amp; Workforce Solutions</h1>
          <p className="lead">
            Professional technical maintenance and flexible workforce solutions for residential, commercial
            and industrial requirements across Dubai, UAE.
          </p>
          <div className="actions">
            <Link href="/services" className="button">
              Explore Our Services
            </Link>
            <Link href="/contact" className="button button--outline">
              Contact Our Team
            </Link>
          </div>
        </div>
        <Photo
          name="rooftop-ac"
          alt="Two technicians working on rooftop ducting beside a row of air conditioning units"
          sizes="(max-width: 900px) 100vw, 50vw"
          priority
          className="hero__photo"
        />
      </section>
      <nav className="trades" aria-label="Services by trade">
        <ul className="wrap">
          {trades.map((t) => (
            <li key={t.name}>
              <Link href={t.href}>{t.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section">
        <div className="wrap split">
          <h2>A technical services company in Dubai</h2>
          <div className="prose">
            <p className="statement">{company.positioning}</p>
            <p>
              Customers come to us for a single repair, a defined project or regular upkeep of a building. In
              each case the scope and price are agreed in writing before work begins.
            </p>
            <Link href="/about" className="more">
              About the company <Icon name="arrow" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap">
          <div className="section-head">
            <h2>Our core services</h2>
            <p>Two ways to work with us: hand over a maintenance job, or request a technician for set hours.</p>
          </div>
          <div className="pairs">
            <div>
              <div className="category__head">
                <h3>Technical maintenance</h3>
                <p>We take responsibility for the job, from the first check to handover.</p>
              </div>
              <ul className="rows rows--stacked">
                {visible(technicalMaintenance).map((s) => (
                  <li key={s.name}>
                    <Link href={s.href} className="row-link">
                      <strong>{s.name}</strong>
                      <span>
                        {s.text}
                        <LicenceNote row={s} />
                      </span>
                      <Icon name="arrow" size={20} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="category__head">
                <h3>Technical workforce solutions</h3>
                <p>Our technicians carry out your task list by the hour, under our supervision.</p>
              </div>
              <ul className="rows rows--stacked">
                {visible(workforceRoles).map((s) => (
                  <li key={s.name} className="row">
                    <strong>{s.name}</strong>
                    <span>
                      {s.text}
                      <LicenceNote row={s} />
                    </span>
                  </li>
                ))}
              </ul>
              <Link href={workforceHref} className="more" style={{ marginTop: 16 }}>
                How workforce solutions work <Icon name="arrow" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Technical maintenance solutions</h2>
            <p>Building maintenance in Dubai, organised by trade so each job goes to the right technician.</p>
          </div>
          <div className="features">
            {services.map((s) => (
              <article className="feature" key={s.slug}>
                <Photo
                  name={s.photo}
                  alt={s.photoAlt}
                  sizes="(max-width: 900px) 100vw, 400px"
                  className="photo--wide"
                />
                <h3>
                  <Link href={serviceHref(s.slug)}>{s.name}</Link>
                </h3>
                <p>{s.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <div className="section-head">
            <h2>Hourly technician services</h2>
            <p>
              Some jobs need an hour, some need a schedule. Choose the arrangement that fits, and change it when
              your needs change.
            </p>
          </div>
          <ArrangementTable />
          <div className="actions" style={{ marginTop: 40 }}>
            <Link href={requestHref("Hourly technician or workforce support")} className="button button--white">
              Request a technician
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Industries we serve</h2>
          </div>
          <ul className="industries industries--brief">
            {industries.map((i) => (
              <li key={i.name}>
                <Icon name={i.icon} size={26} />
                {i.name}
              </li>
            ))}
          </ul>
          <Link href="/industries" className="more" style={{ marginTop: 24 }}>
            What we do for each sector <Icon name="arrow" size={20} />
          </Link>
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap split split--even">
          <Photo
            name="site-team"
            alt="Two site workers in hard hats and high-visibility vests checking a plan on a tablet"
            sizes="(max-width: 900px) 100vw, 580px"
            className="photo--square"
          />
          <div>
            <h2>Why choose us</h2>
            <dl className="prose" style={{ marginTop: 32 }}>
              {[reasons[0], reasons[1], reasons[4], reasons[5]].map((r) => (
                <div key={r.title} className="reasons" style={{ display: "block" }}>
                  <dt>
                    <h3>{r.title}</h3>
                  </dt>
                  <dd>
                    <p>{r.text}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/why-choose-us" className="more" style={{ marginTop: 24 }}>
              See how we work with customers <Icon name="arrow" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Our work process</h2>
          </div>
          <ProcessList />
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap split split--even">
          <div>
            <h2 style={{ marginBottom: 32 }}>Contact information</h2>
            <ContactList full />
          </div>
          <MapBlock url={company.mapEmbedUrl} place={company.address ?? company.location} exact={Boolean(company.address)} />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
