import { NextResponse } from "next/server";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on
  if (body.website) return NextResponse.json({ ok: true });

  const handle = clean(body.handle, 60);
  const goals = clean(body.goals, 1000);
  if (!handle || !goals) {
    return NextResponse.json({ error: "Please enter your TikTok handle and your goals." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const key = process.env.RESEND_API_KEY;

  if (!to || !key) {
    // Not configured yet: applications are only visible in server logs.
    console.warn("RESEND_API_KEY / CONTACT_TO_EMAIL not set. Application not emailed:", { handle, goals });
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Koricene Applications <onboarding@resend.dev>",
      to: [to],
      subject: `New Koricene application: ${handle}`,
      text: `TikTok handle: ${handle}\n\nWhat they expect to achieve:\n${goals}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We could not save your details." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
