import { notFound } from "next/navigation";
import { PageHero } from "@/components/Blocks";
import { documents } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Company Documents",
  "Trade licence and company documents of ALBARIQ ALSAMA TECHNICAL SERVICES CO., Dubai.",
  "/company-documents",
);

/** Switched on in src/data/company.ts. */
export default function Documents() {
  if (!documents.enabled || documents.items.length === 0) notFound();
  return (
    <>
      <PageHero
        trail={[{ name: "Company Documents", path: "/company-documents" }]}
        title="Company documents"
        intro="Licences and certificates for customers and procurement teams."
      />
      <section className="section">
        <div className="wrap">
          <table className="schedule">
            <caption className="sr-only">Company documents</caption>
            <thead>
              <tr>
                <th scope="col">Document</th>
                <th scope="col">Issued by</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {documents.items.map((d) => (
                <tr key={d.title}>
                  <th scope="row">{d.file ? <a href={d.file}>{d.title} (PDF)</a> : d.title}</th>
                  <td data-label="Issued by">{d.issuer}</td>
                  <td data-label="Details">
                    {[d.reference, d.validUntil && `Valid until ${d.validUntil}`].filter(Boolean).join(". ") ||
                      "Available on request"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
