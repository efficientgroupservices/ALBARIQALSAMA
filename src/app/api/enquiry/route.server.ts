import { z } from "zod";
import { serviceOptions } from "@/data/services";
import { readForm, reply, sendMail } from "@/lib/forms";
import { email, fieldErrors, mobile, text, values } from "@/lib/validation";

const schema = z.object({
  name: text(100, "Enter your full name"),
  company: z.string().trim().max(120).default(""),
  email,
  mobile,
  service: z.string().refine((v) => serviceOptions.includes(v), "Choose a service"),
  location: text(160, "Enter the area or building"),
  message: text(3000, "Describe the work you need"),
  consent: z.literal("yes", "Tick the box so we can use your details to reply"),
});

export async function POST(request: Request) {
  const form = await readForm(request, 100_000);
  if ("stop" in form) return form.stop;

  const parsed = schema.safeParse(values(form.data));
  if (!parsed.success) return reply(422, "Check the highlighted fields.", fieldErrors(parsed.error));
  const v = parsed.data;

  const sent = await sendMail({
    kind: "enquiry",
    subject: `Service request: ${v.service} (${v.location})`,
    replyTo: v.email,
    rows: [
      ["Full name", v.name],
      ["Company", v.company],
      ["Email", v.email],
      ["Mobile", v.mobile],
      ["Service required", v.service],
      ["Project location", v.location],
      ["Message", v.message],
    ],
  });
  return sent
    ? reply(200, "Request sent.")
    : reply(503, "Your request was not sent because our email service is unavailable. Try again later.");
}
