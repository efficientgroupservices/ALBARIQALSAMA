import { z } from "zod";

export const text = (max: number, message: string) =>
  z.string().trim().min(2, message).max(max, `Use ${max} characters or fewer`);

export const email = z.string().trim().max(160).pipe(z.email("Enter an email address like name@company.com"));

export const mobile = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a phone number with digits only, like +971 50 000 0000");

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0])] ??= issue.message;
  return out;
}

export const values = (data: FormData) =>
  Object.fromEntries([...data.entries()].filter(([, v]) => typeof v === "string"));
