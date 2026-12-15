"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

type State = { status: "idle" | "sending" | "sent" | "error"; message: string; fields: Record<string, string> };
const idle: State = { status: "idle", message: "", fields: {} };

export function useForm(endpoint: string) {
  const [state, setState] = useState<State>(idle);
  const token = useRef<Promise<string> | null>(null);
  const result = useRef<HTMLDivElement>(null);

  /** The token is fetched when someone starts filling in the form. */
  const prepare = useCallback(() => {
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
    if (state.status === "sent") result.current?.focus();
  }, [state.status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === "sending") return;
    const form = event.currentTarget;
    const body = new FormData(form);
    setState({ ...idle, status: "sending" });

    let next: State;
    try {
      body.set("token", await prepare());
      const res = await fetch(endpoint, { method: "POST", body });
      const data = (await res.json()) as { ok: boolean; message: string; fields?: Record<string, string> };
      next = data.ok
        ? { status: "sent", message: data.message, fields: {} }
        : { status: "error", message: data.message, fields: data.fields ?? {} };
    } catch {
      next = {
        status: "error",
        message: "The form did not reach us. Check your connection, then send it again.",
        fields: {},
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
