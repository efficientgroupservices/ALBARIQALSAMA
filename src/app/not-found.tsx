import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Page not found</h1>
        <p className="lead">The address may have changed. Try our services or contact page.</p>
        <div className="actions">
          <Link href="/services" className="button">
            Explore Our Services
          </Link>
          <Link href="/contact" className="button button--outline">
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
