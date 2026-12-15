import { createToken } from "@/lib/forms";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ token: createToken() }, { headers: { "Cache-Control": "no-store" } });
}
