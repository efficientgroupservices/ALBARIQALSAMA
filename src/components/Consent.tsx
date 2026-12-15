"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const KEY = "cookie-choice";
const OPEN = "open-cookie-preferences";
type Choice = "accepted" | "declined";

export function CookieButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className ?? "link-button"}
      onClick={() => window.dispatchEvent(new Event(OPEN))}
    >
      Cookie preferences
    </button>
  );
}

/** Google Analytics loads only after the visitor accepts. */
export function Consent({ gaId }: { gaId: string }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      // Storage is blocked, so ask again on each visit.
    }
    if (saved === "accepted" || saved === "declined") setChoice(saved);
    else setOpen(true);

    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() => panel.current?.focus());
    };
    window.addEventListener(OPEN, reopen);
    return () => window.removeEventListener(OPEN, reopen);
  }, []);

  const save = (next: Choice) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // The choice still applies to this page view.
    }
    setOpen(false);
    if (next === "declined") {
      for (const part of document.cookie.split("; ")) {
        const name = part.split("=")[0];
        if (!/^_ga/.test(name)) continue;
        const root = location.hostname.split(".").slice(-2).join(".");
        for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${root}`]) {
          document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
        }
      }
      // Analytics cannot be unloaded from a running page, so start a clean one.
      if (choice === "accepted") location.reload();
    }
    setChoice(next);
  };

  return (
    <>
      {choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {open && (
        <section className="consent" aria-labelledby="consent-title" ref={panel} tabIndex={-1}>
          <div>
            <h2 id="consent-title">Analytics cookies</h2>
            <p>
              We would like to use Google Analytics to see which pages are useful. It stays off unless you
              accept. <Link href="/cookie-policy">Read the cookie policy</Link>
            </p>
          </div>
          <div className="consent__actions">
            <button type="button" className="button button--outline" onClick={() => save("declined")}>
              Decline
            </button>
            <button type="button" className="button button--outline" onClick={() => save("accepted")}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}
