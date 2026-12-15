import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";
export const runtime = "nodejs";
const recent = new Map<string, number>();
export async function POST(request: Request) {
  const service = process.env.EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const template = process.env.EMAILJS_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  if (process.env.CONTACT_SERVER_MODE !== "true" || !service || !template || !publicKey || !privateKey) return NextResponse.json({ ok: false }, { status: 503 });
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return NextResponse.json({ ok: false }, { status: 403 });
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ ok: false }, { status: 415 });
  let raw: string;
  try { raw = await request.text(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (raw.length > 10000) return NextResponse.json({ ok: false }, { status: 413 });
  let parsed: ReturnType<typeof contactSchema.safeParse>;
  try { parsed = contactSchema.safeParse(JSON.parse(raw)); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!parsed.success || parsed.data.website) return NextResponse.json({ ok: false }, { status: 400 });
  const now = Date.now(), ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  for (const [key, stamp] of recent) if (now - stamp >= 60000) recent.delete(key);
  const previous = recent.get(ip);
  if (previous !== undefined && now - previous < 60000) return NextResponse.json({ ok: false }, { status: 429 });
  if (recent.size >= 5000) return NextResponse.json({ ok: false }, { status: 429 });
  recent.set(ip, now);
  try {
    const { name, email, message } = parsed.data;
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service_id: service, template_id: template, user_id: publicKey, accessToken: privateKey, template_params: { name, email, message } }), signal: AbortSignal.timeout(10000) });
    return NextResponse.json({ ok: response.ok }, { status: response.ok ? 200 : 502 });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
