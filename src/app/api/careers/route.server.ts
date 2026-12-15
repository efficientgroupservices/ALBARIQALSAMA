import { z } from "zod";
import { trades, vacancies } from "@/data/vacancies";
import { readForm, reply, sendMail } from "@/lib/forms";
import { email, fieldErrors, mobile, text, values } from "@/lib/validation";

const MAX_FILE = 5 * 1024 * 1024;
const positions = [...vacancies.map((v) => v.title), ...trades];

const schema = z.object({
  name: text(100, "Enter your full name"),
  email,
  mobile,
  position: z.string().refine((v) => positions.includes(v), "Choose a position or trade"),
  location: text(120, "Enter where you live now"),
  experience: z.string().trim().max(2000, "Use 2000 characters or fewer").default(""),
  consent: z.literal("yes", "Tick the box so we can review your application"),
});

/** Checks the first bytes of the file, because a file name alone proves nothing. */
function cvType(name: string, bytes: Buffer) {
  const ext = name.toLowerCase().split(".").pop();
  const starts = (hex: string) => bytes.subarray(0, hex.length / 2).toString("hex") === hex;
  if (ext === "pdf" && starts("25504446")) return "application/pdf";
  if (ext === "doc" && starts("d0cf11e0")) return "application/msword";
  if (ext === "docx" && starts("504b0304"))
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  return null;
}

export async function POST(request: Request) {
  const form = await readForm(request, MAX_FILE + 100_000);
  if ("stop" in form) return form.stop;

  const parsed = schema.safeParse(values(form.data));
  const errors = parsed.success ? {} : fieldErrors(parsed.error);

  const cv = form.data.get("cv");
  let file: { bytes: Buffer; type: string; ext: string } | null = null;
  if (!(cv instanceof File) || cv.size === 0) errors.cv = "Attach your CV";
  else if (cv.size > MAX_FILE) errors.cv = "Attach a file of 5 MB or less";
  else {
    const bytes = Buffer.from(await cv.arrayBuffer());
    const type = cvType(cv.name, bytes);
    if (type) file = { bytes, type, ext: cv.name.toLowerCase().split(".").pop()! };
    else errors.cv = "Attach a PDF, DOC or DOCX file";
  }
  if (!parsed.success || !file) return reply(422, "Check the highlighted fields.", errors);
  const v = parsed.data;

  const safeName = v.name.replace(/[^\p{L}\p{N} -]/gu, "").trim().replace(/\s+/g, "-") || "applicant";
  const sent = await sendMail({
    kind: "careers",
    subject: `Job application: ${v.position} (${v.name})`,
    replyTo: v.email,
    rows: [
      ["Full name", v.name],
      ["Email", v.email],
      ["Mobile", v.mobile],
      ["Position or trade", v.position],
      ["Current location", v.location],
      ["Experience", v.experience],
    ],
    attachment: { filename: `CV-${safeName}.${file.ext}`, content: file.bytes, contentType: file.type },
  });
  return sent
    ? reply(200, "Application sent.")
    : reply(503, "Your application was not sent because our email service is unavailable. Try again later.");
}
