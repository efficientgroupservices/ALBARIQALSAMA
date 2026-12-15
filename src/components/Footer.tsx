import Link from "next/link";
import { company, documents } from "@/data/company";
import { serviceLinks } from "@/data/services";
import { gaId } from "@/lib/site";
import { CookieButton } from "./Consent";
import { ContactList } from "./ContactList";
import { Logo } from "./Logo";

const quick = [
  { name: "About Us", href: "/about" },
  { name: "Industries We Serve", href: "/industries" },
  { name: "Why Choose Us", href: "/why-choose-us" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__about">
          <Logo inverse />
          <p>
            Technical maintenance and workforce support for homes, businesses and managed buildings in
            Dubai.
          </p>
          {company.tradeLicence && (
            <p>
              Trade licence {company.tradeLicence.number}, {company.tradeLicence.authority}
            </p>
          )}
        </div>
        <nav aria-labelledby="footer-quick">
          <h2 id="footer-quick">Quick links</h2>
          <ul>
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.name}</Link>
              </li>
            ))}
            {documents.enabled && (
              <li>
                <Link href="/company-documents">Company Documents</Link>
              </li>
            )}
          </ul>
        </nav>
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services">Our services</h2>
          <ul>
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services">All services</Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ContactList />
          {company.social.length > 0 && (
            <ul className="footer__social">
              {company.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener noreferrer" target="_blank">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="wrap footer__legal">
        <p>
          Copyright © {company.copyrightYear} {company.name}
        </p>
        <ul>
          <li>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </li>
          <li>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </li>
          {gaId && (
            <li>
              <CookieButton />
            </li>
          )}
        </ul>
        <p>Dubai, UAE</p>
      </div>
    </footer>
  );
}
