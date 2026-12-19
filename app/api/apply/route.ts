import { NextResponse } from "next/server";

// Trim, cap the length and strip control characters (stops line breaks being injected into the email subject).
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";

// Best-effort rate limit: 5 applications per IP per hour. Memory is per server instance, so this slows
// down simple spam but is not a hard guarantee. For stronger protection add Cloudflare Turnstile.
const hits = new Map<string, { count: number; reset: number }>();
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 1000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const e = hits.get(ip);
  if (!e || e.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  e.count += 1;
  return e.count > LIMIT;
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 415 });
  }
  if (Number(req.headers.get("content-length") ?? 0) > 10_000) {
    return NextResponse.json({ error: "Invalid request." }, { status: 413 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many applications from your connection. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on
  if (body.website) return NextResponse.json({ ok: true });

  const handle = clean(body.handle, 60).replace(/[\r\n]+/g, " ");
  const goals = clean(body.goals, 1000);
  if (!handle || !goals) {
    return NextResponse.json({ error: "Please enter your TikTok handle and your goals." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const key = process.env.RESEND_API_KEY;

  if (!to || !key) {
    // Never log applicant details. Report the problem so it gets fixed.
    console.error("Application email is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true }); // local dev only
    return NextResponse.json({ error: "We could not save your details right now." }, { status: 503 });
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Koricene Applications <onboarding@resend.dev>",
        to: [to],
        subject: `New Koricene application: ${handle}`,
        text: `TikTok handle: ${handle}\n\nWhat they expect to achieve:\n${goals}`,
      }),
    });
  } catch {
    console.error("Resend request failed (network error).");
    return NextResponse.json({ error: "We could not save your details." }, { status: 502 });
  }

  if (!res.ok) {
    // Log the status only, not the applicant's details.
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We could not save your details." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
