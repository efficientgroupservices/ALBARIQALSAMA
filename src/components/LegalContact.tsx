import Link from "next/link";
import { company } from "@/data/company";
import { telHref } from "@/lib/site";

/** Uses whichever contact details are verified, and always offers the form. */
export function LegalContact({ about }: { about: string }) {
  return (
    <p>
      For questions about {about}, use our <Link href="/contact">contact page</Link>
      {company.email && (
        <>
          , email <a href={`mailto:${company.email}`}>{company.email}</a>
        </>
      )}
      {company.phone && (
        <>
          {" "}
          or call <a href={telHref(company.phone)}>{company.phone}</a>
        </>
      )}
      .
    </p>
  );
}
