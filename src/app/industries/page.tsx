import { CallToAction, PageHero } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { industries } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Building Maintenance Dubai: Industries We Serve",
  "Building maintenance in Dubai for homes, offices, shops, commercial buildings, contractors, property managers, facility management firms and industrial sites.",
  "/industries",
);

export default function Industries() {
  return (
    <>
      <PageHero
        trail={[{ name: "Industries", path: "/industries" }]}
        title="Industries we serve"
        intro="A villa, a shop and a warehouse need different things from a maintenance company. This is how we support each type of customer."
        photo="dubai"
        photoAlt="Dubai skyline with Burj Khalifa above a highway interchange"
      />
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">Sectors</h2>
          <ul className="industries">
            {industries.map((i) => (
              <li key={i.name}>
                <Icon name={i.icon} size={34} />
                <h3>{i.name}</h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--grey">
        <div className="wrap split">
          <h2>For procurement and building teams</h2>
          <div className="prose">
            <p className="statement">
              Send us your scope, drawings or snag list and we will quote against each item.
            </p>
            <p>
              If your process needs supplier registration, site inductions or work permits, include the
              requirements with your request so we can review them before quoting.
            </p>
          </div>
        </div>
      </section>
      <CallToAction
        title="Discuss your property or site"
        text="Tell us what type of building you manage and which trades you need."
      />
    </>
  );
}
