import Script from "next/script";
import type { InputHTMLAttributes, ReactNode } from "react";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  wide?: boolean;
  children?: (props: Record<string, unknown>) => ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "children">;

export function Field({ name, label, error, hint, optional, wide, children, ...input }: FieldProps) {
  const id = `f-${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const props = {
    id,
    name,
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": described,
  };
  return (
    <div className={wide ? "field field--wide" : "field"}>
      <label htmlFor={id}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children ? children(props) : <input {...props} {...input} />}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsentBox({ error, children }: { error?: string; children: ReactNode }) {
  return (
    <div className="field field--wide">
      <label className="checkbox">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "consent-error" : undefined}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p className="field__error" id="consent-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden trap field, plus Cloudflare Turnstile when a key is configured. */
export function SpamGuard({ siteKey }: { siteKey: string | null }) {
  return (
    <>
      <div className="trap" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {siteKey && (
        <div className="field field--wide">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" />
        </div>
      )}
    </>
  );
}
