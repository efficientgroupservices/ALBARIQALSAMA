"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { serviceOptions } from "@/data/services";
import { emailForms } from "@/lib/site";
import { ConsentBox, Field, SpamGuard, WhatsAppNext } from "./Fields";
import { useForm } from "./useForm";

const whatsappText = (v: Record<string, string>) =>
  [
    "Hello, I would like to request a service.",
    "",
    `Name: ${v.name}`,
    ...(v.company ? [`Company: ${v.company}`] : []),
    ...(v.email ? [`Email: ${v.email}`] : []),
    `Mobile: ${v.mobile}`,
    `Service: ${v.service}`,
    `Location: ${v.location}`,
    "",
    v.message,
  ].join("\n");

export function RequestForm({ siteKey }: { siteKey: string | null }) {
  const { state, submit, prepare, result, reset } = useForm("/api/enquiry", whatsappText);
  const [service, setService] = useState("");

  // Links such as /contact?service=Plumbing+and+sanitary#request preselect the service.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get("service");
    if (wanted && serviceOptions.includes(wanted)) setService(wanted);
  }, []);

  if (state.whatsapp) return <WhatsAppNext link={state.whatsapp} panel={result} onBack={reset} />;
  if (state.status === "sent") {
    return (
      <div className="form-done" ref={result} tabIndex={-1} role="status">
        <h3>Request sent</h3>
        <p>Thank you. We have your details and will reply by email or phone about the next step.</p>
        <button type="button" className="button button--outline" onClick={reset}>
          Send another request
        </button>
      </div>
    );
  }
  const e = state.fields;
  return (
    <form className="form" onSubmit={submit} onFocus={prepare}>
      <Field name="name" label="Full name" autoComplete="name" maxLength={100} error={e.name} />
      <Field name="company" label="Company name" autoComplete="organization" maxLength={120} optional error={e.company} />
      <Field name="email" label="Email address" type="email" autoComplete="email" maxLength={160} optional={!emailForms} error={e.email} />
      <Field name="mobile" label="Mobile number" type="tel" autoComplete="tel" maxLength={20} error={e.mobile} />
      <Field name="service" label="Service required" error={e.service}>
        {(p) => (
          <select {...p} value={service} onChange={(ev) => setService(ev.target.value)}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="location" label="Project location" maxLength={160} error={e.location} />
      <Field
        name="message"
        label="Message"
        hint="Describe the work, the type of property and when you need it."
        wide
        error={e.message}
      >
        {(p) => <textarea {...p} rows={5} maxLength={emailForms ? 3000 : 1200} />}
      </Field>
      {emailForms && <SpamGuard siteKey={siteKey} />}
      <ConsentBox error={e.consent}>
        Use my details to reply to this request, as described in the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </ConsentBox>
      <div className="form__end">
        <button type="submit" className="button" disabled={state.status === "sending"}>
          {!emailForms ? "Continue in WhatsApp" : state.status === "sending" ? "Sending…" : "Send request"}
        </button>
        <p className="form__status" role="alert">
          {state.message}
        </p>
      </div>
      <noscript>This form needs JavaScript. Please contact us by phone instead.</noscript>
    </form>
  );
}
