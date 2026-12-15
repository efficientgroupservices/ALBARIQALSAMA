"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { company } from "@/data/company";
import { emailForms, whatsappHref } from "@/lib/site";

type State = {
  status: "idle" | "sending" | "sent" | "error";
  message: string;
  fields: Record<string, string>;
  /** Set when the form opened WhatsApp instead of sending an email. */
  whatsapp: string;
};
const idle: State = { status: "idle", message: "", fields: {}, whatsapp: "" };

export function useForm(endpoint: string, whatsappText: (values: Record<string, string>) => string) {
  const [state, setState] = useState<State>(idle);
  const token = useRef<Promise<string> | null>(null);
  const result = useRef<HTMLDivElement>(null);

  /** The token is fetched when someone starts filling in the form. */
  const prepare = useCallback(() => {
    if (!emailForms) return Promise.resolve("");
    token.current ??= fetch("/api/form-token")
      .then((r) => r.json())
      .then((d: { token: string }) => d.token)
      .catch(() => {
        token.current = null;
        return "";
      });
    return token.current;
  }, []);

  useEffect(() => {
    if (state.status === "sent" || state.whatsapp) result.current?.focus();
  }, [state.status, state.whatsapp]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === "sending") return;
    const form = event.currentTarget;
    const body = new FormData(form);

    if (!emailForms) {
      if (!company.whatsapp) {
        setState({ ...idle, status: "error", message: "Please use the contact details on this website to reach us." });
        return;
      }
      const values: Record<string, string> = {};
      for (const [key, value] of body) if (typeof value === "string") values[key] = value.trim();
      const whatsapp = whatsappHref(company.whatsapp, whatsappText(values));
      window.open(whatsapp, "_blank", "noopener,noreferrer");
      setState({ ...idle, whatsapp });
      return;
    }

    setState({ ...idle, status: "sending" });

    let next: State;
    try {
      body.set("token", await prepare());
      const res = await fetch(endpoint, { method: "POST", body });
      const data = (await res.json()) as { ok: boolean; message: string; fields?: Record<string, string> };
      next = data.ok
        ? { ...idle, status: "sent", message: data.message }
        : { ...idle, status: "error", message: data.message, fields: data.fields ?? {} };
    } catch {
      next = {
        ...idle,
        status: "error",
        message: "The form did not reach us. Check your connection, then send it again.",
      };
    }
    setState(next);
    if (next.status === "error") {
      (window as { turnstile?: { reset: () => void } }).turnstile?.reset();
      const first = [...form.elements].find((el) => (el as HTMLInputElement).name in next.fields);
      (first as HTMLElement | undefined)?.focus();
    }
  }

  return { state, submit, prepare, result, reset: () => setState(idle) };
}
