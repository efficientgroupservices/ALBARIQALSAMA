import Link from "next/link";
import {
  ArrangementTable,
  CallToAction,
  JsonLd,
  LicenceNote,
  PageHero,
  ProcessList,
  requestHref,
} from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { manpowerSupplyApproved } from "@/data/company";
import { visible, workforceHref, workforceRoles } from "@/data/services";
import { pageMeta, serviceSchema } from "@/lib/seo";

const title = "Technical Workforce Solutions Dubai";
const description =
  "AC technicians, plumbing technicians, maintenance workers and helpers in Dubai, by the hour or per project, as a supervised technical service.";

export const metadata = pageMeta(title, description, workforceHref);

const needs = [
  "A task list or scope, even a short one",
  "Site address, working hours and access rules",
  "Any building permit or no-objection certificate the work needs",
  "Who will supply materials and spare parts",
  "Water, power and a safe work area on site",
  "One contact person who can approve changes",
];

const comparison = [
  {
    topic: "Who directs the work",
    managed: "Our company plans and supervises the tasks you request",
    supply: "The client directs workers day to day",
  },
  {
    topic: "What you pay for",
    managed: "Hours or work completed, against a quotation",
    supply: "Workers placed with your business for a period",
  },
  {
    topic: "Who answers for the result",
    managed: "We do, against the agreed scope",
    supply: "Usually the client who directs the workers",
  },
];

export default function Workforce() {
  return (
    <>
      <JsonLd data={serviceSchema(title, description, workforceHref)} />
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: "Workforce Solutions", path: workforceHref },
        ]}
        title="Flexible Technical Workforce Solutions"
        intro="When you have a list of tasks rather than one big project, request a technician for the hours you need. Our team plans the visit, supervises the work and reports back to you."
        photo="tool-belt"
        photoAlt="Technician wearing a belt of hand tools and holding a power tool"
      >
        <Link href={requestHref("Hourly technician or workforce support")} className="button">
          Request a technician
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="category__head">
            <h2>Who you can request</h2>
            <p>Not sure which trade you need? Describe the problem and we will advise.</p>
          </div>
          <ul className="rows">
            {visible(workforceRoles).map((r) => (
              <li key={r.name} className="row">
                <strong>{r.name}</strong>
                <span>
                  {r.text}
                  <LicenceNote row={r} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <div className="section-head">
            <h2>Engagement arrangements</h2>
            <p>Each arrangement starts with a written quotation, so hours, rates and materials are clear.</p>
          </div>
          <ArrangementTable />
        </div>
      </section>

      {!manpowerSupplyApproved && (
        <section className="section" id="difference">
          <div className="wrap">
            <div className="section-head">
              <h2>A managed service, not manpower supply</h2>
              <p>The two are often confused. This is what we offer, and what we do not.</p>
            </div>
            <table className="schedule schedule--compare">
              <caption className="sr-only">Our managed technical service compared with manpower supply</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Topic</span>
                  </th>
                  <th scope="col">Our managed technical service</th>
                  <th scope="col">Manpower supply (not offered)</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c) => (
                  <tr key={c.topic}>
                    <th scope="row">{c.topic}</th>
                    <td data-label="Our service">{c.managed}</td>
                    <td data-label="Manpower supply">{c.supply}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 28, maxWidth: "78ch", color: "var(--muted)" }}>
              Manpower supply, temporary employment and labour outsourcing are regulated separately by the UAE
              Ministry of Human Resources and Emiratisation (MOHRE). If that is what you need, please contact an
              agency approved for it.
            </p>
          </div>
        </section>
      )}

      <section className="section section--grey">
        <div className="wrap split">
          <div className="category__head">
            <h2>What we need from you</h2>
            <p>Having these ready helps us quote accurately and start on time.</p>
          </div>
          <ul className="ticks">
            {needs.map((n) => (
              <li key={n}>
                <Icon name="check" size={20} />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>How a service request works</h2>
          </div>
          <ProcessList />
        </div>
      </section>

      <CallToAction
        title="Send us your task list"
        text="Include the trade, the location and the hours you have in mind. We will confirm what is possible and send a quotation."
        service="Hourly technician or workforce support"
      />
    </>
  );
}
