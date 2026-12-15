import { CallToAction, PageHero } from "@/components/Blocks";
import { Photo } from "@/components/Photo";
import { company } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Us: Technical Services in Dubai",
  "ALBARIQ ALSAMA TECHNICAL SERVICES CO. is a Dubai-based company providing maintenance solutions and technical workforce support. See how we work.",
  "/about",
);

const values = [
  { title: "Honesty", text: "We say what a job needs, what it does not need, and when it is outside our scope." },
  { title: "Care", text: "We work in people's homes and workplaces, and treat them that way." },
  { title: "Reliability", text: "We agree dates we can keep, and tell you early if something changes." },
  { title: "Accountability", text: "If agreed work is not right, we want to hear about it and put it right." },
];

export default function About() {
  return (
    <>
      <PageHero
        trail={[{ name: "About Us", path: "/about" }]}
        title="About ALBARIQ ALSAMA"
        intro="Maintenance solutions and technical workforce support for customers in Dubai."
      />

      <section className="section">
        <div className="wrap split">
          <h2>Who we are</h2>
          <div className="prose">
            <p className="statement">{company.positioning}</p>
            <p>
              Our work covers air conditioning, ventilation, plumbing and sanitary works, carpentry, wood flooring
              and plastering. Customers can hand over a complete job or request technicians for set hours.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap split split--even">
          <Photo
            name="plan-review"
            alt="Man in blue workwear reviewing a printed floor plan beside a window"
            sizes="(max-width: 900px) 100vw, 580px"
            className="photo--tall"
          />
          <div className="prose">
            <h2>What the business does</h2>
            <p>
              We serve homeowners and tenants, offices, shops, property managers, contractors and facility
              management companies. Some need one repair. Others need several trades on one site, or a building
              looked after through the year.
            </p>
            <h2 style={{ marginTop: "1.6em" }}>How we approach a job</h2>
            <p>
              We ask questions first, visit the site when photos are not enough, and put the scope in writing.
              Work starts when you have approved the quotation and access is arranged. If we find something
              unexpected, we stop and agree the change with you.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap pairs">
          <div>
            <h2>Commitment to quality</h2>
            <p>
              Quality starts with a clear scope. It tells the technician what finished looks like, and gives you
              something to check the work against. At handover we go through it together and record anything left
              to do.
            </p>
          </div>
          <div>
            <h2>Customer satisfaction</h2>
            <p>
              A good job also means arriving as agreed, keeping the area tidy and answering questions plainly.
              Feedback after handover comes back to the team that did the work.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap split">
          <h2>Our values</h2>
          <ul className="rows">
            {values.map((v) => (
              <li key={v.title} className="row">
                <strong>{v.title}</strong>
                <span>{v.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
