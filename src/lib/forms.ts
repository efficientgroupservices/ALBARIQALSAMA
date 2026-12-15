import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";
import { hasDomain, siteUrl } from "./site";

/* ---------- Signed form token: blocks bots that post without opening the page ---------- */

const secret = process.env.FORM_SECRET || randomBytes(32).toString("hex");
const MIN_AGE = 3_000;
const MAX_AGE = 4 * 60 * 60_000;

const sign = (value: string) => createHmac("sha256", secret).update(value).digest("hex");

export const createToken = () => {
  const issued = Date.now().toString();
  return `${issued}.${sign(issued)}`;
};

function tokenState(token: string): "ok" | "early" | "bad" {
  const [issued = "", signature = ""] = token.split(".");
  const expected = Buffer.from(sign(issued));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return "bad";
  const age = Date.now() - Number(issued);
  if (age > MAX_AGE) return "bad";
  return age < MIN_AGE ? "early" : "ok";
}

/* ---------- Rate limit: 10 attempts per address every 15 minutes ---------- */

const WINDOW = 15 * 60_000;
const LIMIT = 10;
const hits = new Map<string, number[]>();

function overLimit(ip: string) {
  const now = Date.now();
  if (hits.size > 5_000) {
    for (const [key, times] of hits) if (times.every((t) => now - t > WINDOW)) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

async function passesTurnstile(token: string, ip: string) {
  const key = process.env.TURNSTILE_SECRET_KEY;
  if (!key) return true;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: key, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8_000),
    });
    return Boolean(((await res.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}

export const reply = (status: number, message: string, fields?: Record<string, string>) =>
  Response.json({ ok: status === 200, message, fields }, { status });

/** Returns the form data, or a finished response when the request should stop here. */
export async function readForm(
  request: Request,
  maxBytes: number,
): Promise<{ data: FormData } | { stop: Response }> {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let sameSite = false;
  try {
    const from = new URL(origin ?? "").host;
    sameSite = from === host || (hasDomain && from === new URL(siteUrl).host);
  } catch {
    // A missing or malformed origin is treated as another site.
  }
  if (!sameSite) return { stop: reply(403, "This form can only be sent from our website.") };

  const length = Number(request.headers.get("content-length"));
  if (!length || length > maxBytes) {
    return { stop: reply(413, "The form is too large. Attach a file of 5 MB or less.") };
  }

  // The last address is the one added by our own proxy, so visitors cannot fake it.
  // DigitalOcean App Platform uses its own header: set CLIENT_IP_HEADER=do-connecting-ip there.
  const ipHeader = process.env.CLIENT_IP_HEADER || "x-forwarded-for";
  const ip = request.headers.get(ipHeader)?.split(",").pop()?.trim() || "unknown";
  if (overLimit(ip)) {
    return { stop: reply(429, "Too many attempts. Wait 15 minutes, then send the form again.") };
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return { stop: reply(400, "The form could not be read. Reload the page and try again.") };
  }

  // Honeypot: people never see this field. Bots get a normal-looking answer and no email is sent.
  if (String(data.get("website") ?? "")) return { stop: reply(200, "Sent.") };

  const state = tokenState(String(data.get("token") ?? ""));
  if (state === "early") return { stop: reply(400, "That was very quick. Wait a moment, then send again.") };
  if (state === "bad") return { stop: reply(400, "This form has expired. Reload the page and try again.") };

  if (!(await passesTurnstile(String(data.get("cf-turnstile-response") ?? ""), ip))) {
    return { stop: reply(400, "The spam check did not complete. Reload the page and try again.") };
  }
  return { data };
}

/* ---------- Email ---------- */

type Mail = {
  kind: "enquiry" | "careers";
  subject: string;
  replyTo: string;
  rows: [string, string][];
  attachment?: { filename: string; content: Buffer; contentType: string };
};

export async function sendMail(mail: Mail): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, ENQUIRY_TO, CAREERS_TO } = process.env;
  const to = mail.kind === "careers" ? CAREERS_TO || ENQUIRY_TO : ENQUIRY_TO;
  if (!SMTP_HOST || !MAIL_FROM || !to) {
    console.error("[forms] Email is not set up: add SMTP_HOST, MAIL_FROM and ENQUIRY_TO.");
    return false;
  }
  const port = Number(SMTP_PORT) || 587;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await transport.sendMail({
      from: MAIL_FROM,
      to,
      replyTo: mail.replyTo,
      subject: mail.subject.replace(/[\r\n]+/g, " ").slice(0, 160),
      text: mail.rows.map(([label, value]) => `${label}: ${value || "-"}`).join("\n\n"),
      attachments: mail.attachment ? [mail.attachment] : [],
    });
    return true;
  } catch (error) {
    console.error("[forms] Email could not be sent:", (error as Error).message);
    return false;
  }
}
