import Link from "next/link";
import { ArrangementTable, CallToAction, LicenceNote, PageHero } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { manpowerSupplyApproved } from "@/data/company";
import { technicalMaintenance, visible, workforceHref, workforceRoles } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Technical Maintenance Services UAE",
  "Technical maintenance services in Dubai, UAE: AC, ventilation, plumbing, carpentry, wood flooring and plastering, plus technicians by the hour or per project.",
  "/services",
);

export default function Services() {
  return (
    <>
      <PageHero
        trail={[{ name: "Services", path: "/services" }]}
        title="Technical maintenance services"
        intro="Our services fall into two categories. Choose technical maintenance when you want a job done from start to finish, or workforce solutions when you need a technician for a list of tasks."
        photo="ducting"
        photoAlt="Worker on a lift fitting ventilation ducting below a concrete ceiling"
      />

      <section className="section">
        <div className="wrap split">
          <div className="category__head">
            <h2>Technical maintenance</h2>
            <p>We inspect, quote, carry out the work and hand it over.</p>
          </div>
          <ul className="rows">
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
      </section>

      <section className="section section--grey">
        <div className="wrap split">
          <div className="category__head">
            <h2>Technical workforce solutions</h2>
            <p>Technicians and helpers for set hours or a defined job, supervised by our company.</p>
            <Link href={workforceHref} className="more">
              See workforce solutions <Icon name="arrow" size={20} />
            </Link>
          </div>
          <ul className="rows">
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
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Hourly and project-based arrangements</h2>
            <p>The arrangement, price and exclusions are confirmed in your quotation.</p>
          </div>
          <ArrangementTable />
          {!manpowerSupplyApproved && (
            <div className="notice" style={{ marginTop: 48 }}>
              <h3>A managed service, not manpower supply</h3>
              <p>
                Both categories are technical services that we manage ourselves. We do not offer manpower supply,
                temporary employment or labour outsourcing, which need separate approval in the UAE.{" "}
                <Link href={`${workforceHref}#difference`}>See the difference</Link>
              </p>
            </div>
          )}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
