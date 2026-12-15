import type { ReactNode } from "react";
import { legalTextReviewed } from "@/data/company";
import { PageHero } from "./Blocks";

type Props = { title: string; path: string; intro: string; updated: string; children: ReactNode };

export function LegalPage({ title, path, intro, updated, children }: Props) {
  return (
    <>
      <PageHero trail={[{ name: title, path }]} title={title} intro={intro} />
      <section className="section">
        <div className="wrap">
          <div className="legal">
            {!legalTextReviewed && (
              <div className="notice">
                <p>Draft: this text is awaiting legal review and may change before it takes effect.</p>
              </div>
            )}
            {children}
            <p style={{ marginTop: "3em", color: "var(--muted)" }}>Last updated: {updated}</p>
          </div>
        </div>
      </section>
    </>
  );
}
