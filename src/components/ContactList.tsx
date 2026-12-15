import type { ReactNode } from "react";
import { company } from "@/data/company";
import { telHref, whatsappHref } from "@/lib/site";
import { Icon, type IconName } from "./Icon";

/** Marks a detail that has not been verified yet. */
export const Pending = () => <span className="pending">To be confirmed</span>;

export function ContactList({ full = false }: { full?: boolean }) {
  const rows: { icon: IconName; label: string; value: ReactNode }[] = [
    {
      icon: "phone",
      label: "Telephone",
      value: company.phone ? <a href={telHref(company.phone)}>{company.phone}</a> : <Pending />,
    },
    {
      icon: "chat",
      label: "WhatsApp",
      value: company.whatsapp ? (
        <a href={whatsappHref(company.whatsapp)} target="_blank" rel="noopener noreferrer">
          {company.whatsapp}
        </a>
      ) : (
        <Pending />
      ),
    },
    {
      icon: "mail",
      label: "Email",
      value: company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : <Pending />,
    },
    { icon: "pin", label: "Location", value: company.address ?? company.location },
  ];
  if (company.poBox) rows.push({ icon: "mail", label: "P.O. Box", value: `P.O. Box ${company.poBox}, ${company.city}` });
  if (full) rows.push({ icon: "clock", label: "Working hours", value: company.hours ?? <Pending /> });

  return (
    <dl className={full ? "contact-list contact-list--full" : "contact-list"}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt>
            {full && <Icon name={row.icon} size={22} />}
            {row.label}
          </dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
