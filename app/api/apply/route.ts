import { NextResponse } from "next/server";

// Trim, cap the length and strip control characters (stops line breaks being injected into the email subject).
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";

export async function POST(req: Request) {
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
