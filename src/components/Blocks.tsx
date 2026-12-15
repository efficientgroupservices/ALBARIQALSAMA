import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "@/data/company";
import type { PhotoKey } from "@/data/photos";
import { arrangements, needsNote, processSteps, visible, type ScopeRow } from "@/data/services";
import type { LicenceState } from "@/data/company";
import { breadcrumbSchema } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol>
        {all.map((c, i) => (
          <li key={c.path}>
            {i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type HeroProps = {
  trail: Crumb[];
  title: string;
  intro: string;
  photo?: PhotoKey;
  photoAlt?: string;
  children?: ReactNode;
};

export function PageHero({ trail, title, intro, photo, photoAlt = "", children }: HeroProps) {
  return (
    <section className={photo ? "page-hero page-hero--photo" : "page-hero"}>
      <div className="page-hero__text">
        <Breadcrumbs trail={trail} />
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {children && <div className="actions">{children}</div>}
      </div>
      {photo && (
        <Photo name={photo} alt={photoAlt} sizes="(max-width: 900px) 100vw, 46vw" priority className="page-hero__photo" />
      )}
    </section>
  );
}

export const LicenceNote = ({ row }: { row: { licence?: LicenceState } }) =>
  needsNote(row) ? <span className="note">Subject to licence and approvals</span> : null;

export function ScopeTable({ rows, caption }: { rows: ScopeRow[]; caption: string }) {
  return (
    <table className="schedule">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Service</th>
          <th scope="col">What it covers</th>
          <th scope="col">Arrangement</th>
        </tr>
      </thead>
      <tbody>
        {visible(rows).map((row) => (
          <tr key={row.item}>
            <th scope="row">
              {row.item}
              <LicenceNote row={row} />
            </th>
            <td>{row.covers}</td>
            <td data-label="Arrangement">{row.arrangement}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ArrangementTable() {
  return (
    <table className="schedule schedule--compare">
      <caption className="sr-only">Service arrangements, what they suit and how they are priced</caption>
      <thead>
        <tr>
          <th scope="col">Arrangement</th>
          <th scope="col">Suits</th>
          <th scope="col">How it is priced</th>
        </tr>
      </thead>
      <tbody>
        {arrangements.map((a) => (
          <tr key={a.name}>
            <th scope="row">{a.name}</th>
            <td data-label="Suits">{a.suits}</td>
            <td data-label="Price">{a.priced}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ProcessList() {
  return (
    <ol className="process">
      {processSteps.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export const requestHref = (service?: string) =>
  service ? `/contact?service=${encodeURIComponent(service)}#request` : "/contact#request";

export function CallToAction({
  title = "Tell us what needs fixing",
  text = "Send the service, the location and a short description. We will reply with questions, a site visit or a quotation.",
  service,
}: {
  title?: string;
  text?: string;
  service?: string;
}) {
  return (
    <section className="cta">
      <div className="wrap cta__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">
          <Link href={requestHref(service)} className="button button--white">
            Request a Service
          </Link>
          {company.whatsapp && (
            <a
              href={whatsappHref(company.whatsapp, "Hello, I would like to ask about a service.")}
              className="button button--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="chat" size={20} />
              WhatsApp us
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
