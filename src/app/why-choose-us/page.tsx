import { CallToAction, PageHero } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { reasons } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Why Choose Us for Maintenance in Dubai",
  "Written quotations, flexible arrangements and clear communication for hourly maintenance services and projects in Dubai. See what to expect when you work with us.",
  "/why-choose-us",
);

const quotation = [
  "The work included, item by item",
  "The arrangement: hourly, fixed scope or planned",
  "Labour and material costs",
  "Anything that is not included",
  "How long the quotation is valid",
];

export default function Why() {
  return (
    <>
      <PageHero
        trail={[{ name: "Why Choose Us", path: "/why-choose-us" }]}
        title="Why choose us"
        intro="Maintenance goes well when both sides know what was agreed. That is how we set up every job."
        photo="joinery"
        photoAlt="Carpenter's hands marking a cutting line on a wooden board"
      />
      <section className="section">
        <div className="wrap split">
          <h2>What you can expect</h2>
          <ul className="reasons">
            {reasons.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--grey">
        <div className="wrap split">
          <div className="category__head">
            <h2>What a quotation tells you</h2>
            <p>Check these points before you approve any maintenance work, ours included.</p>
          </div>
          <ul className="ticks">
            {quotation.map((q) => (
              <li key={q}>
                <Icon name="check" size={20} />
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction title="Ask for a quotation" />
    </>
  );
}
