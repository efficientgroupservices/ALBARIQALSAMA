"use client";

import Link from "next/link";
import { trades } from "@/data/vacancies";
import { ConsentBox, Field, SpamGuard } from "./Fields";
import { useForm } from "./useForm";

export function CareersForm({ siteKey, openings }: { siteKey: string | null; openings: string[] }) {
  const { state, submit, prepare, result } = useForm("/api/careers");

  if (state.status === "sent") {
    return (
      <div className="form-done" ref={result} tabIndex={-1} role="status">
        <h3>Application sent</h3>
        <p>Thank you. We have your details and CV, and will contact you if a suitable role is available.</p>
      </div>
    );
  }
  const e = state.fields;
  return (
    <form className="form" onSubmit={submit} onFocus={prepare}>
      <Field name="name" label="Full name" autoComplete="name" maxLength={100} error={e.name} />
      <Field name="email" label="Email address" type="email" autoComplete="email" maxLength={160} error={e.email} />
      <Field name="mobile" label="Mobile number" type="tel" autoComplete="tel" maxLength={20} error={e.mobile} />
      <Field name="location" label="Current location" maxLength={120} error={e.location} />
      <Field name="position" label="Position or trade" wide error={e.position}>
        {(p) => (
          <select {...p} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {openings.length > 0 && (
              <optgroup label="Open positions">
                {openings.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </optgroup>
            )}
            <optgroup label="General application">
              {trades.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </optgroup>
          </select>
        )}
      </Field>
      <Field
        name="experience"
        label="Experience"
        hint="Your trade, years of experience and the type of sites you have worked on."
        optional
        wide
        error={e.experience}
      >
        {(p) => <textarea {...p} rows={4} maxLength={2000} />}
      </Field>
      <Field
        name="cv"
        label="CV"
        hint="PDF, DOC or DOCX, up to 5 MB. Please leave out passport and Emirates ID copies."
        wide
        type="file"
        accept=".pdf,.doc,.docx"
        error={e.cv}
      />
      <SpamGuard siteKey={siteKey} />
      <ConsentBox error={e.consent}>
        Use my details and CV to consider me for work, as described in the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </ConsentBox>
      <div className="form__end">
        <button type="submit" className="button" disabled={state.status === "sending"}>
          {state.status === "sending" ? "Sending…" : "Send application"}
        </button>
        <p className="form__status" role="alert">
          {state.message}
        </p>
      </div>
      <noscript>This form needs JavaScript.</noscript>
    </form>
  );
}
