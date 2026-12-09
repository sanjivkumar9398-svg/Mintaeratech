import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Validates the lead and forwards it to the Google Apps Script
 * web app attached to the leads Google Sheet (see README.md → "Contact form → Google Sheets").
 *
 * Needs two environment variables on Vercel:
 *   GOOGLE_SHEETS_WEBHOOK_URL  the Apps Script web app URL (ends in /exec)
 *   GOOGLE_SHEETS_SECRET       the same secret as SECRET in google-apps-script/Code.gs
 */
export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success for bots.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: str(body.name, 200),
    email: str(body.email, 200),
    company: str(body.company, 200),
    message: str(body.message, 5000),
    preferred: str(body.preferred, 120),
    page: str(body.page, 500),
    source: str(body.source, 500),
  };

  if (!lead.name || !lead.message || !EMAIL.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_SECRET;
  if (!url || !secret) {
    console.error("Lead not saved: GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_SECRET is not set.");
    return NextResponse.json({ ok: false, error: "The form isn't connected yet." }, { status: 500 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // The optional preferred call time goes at the top of the message, so it shows in the sheet and the alert email.
      body: JSON.stringify({
        name: lead.name,
        email: lead.email,
        company: lead.company,
        message: lead.preferred ? `Preferred call time: ${lead.preferred}\n\n${lead.message}` : lead.message,
        page: lead.page,
        source: lead.source,
        secret,
      }),
      redirect: "follow",
      cache: "no-store",
    });
    const out = await res.json().catch(() => null);
    if (!res.ok || !out?.ok) {
      console.error("Google Sheets rejected the lead:", res.status, out);
      return NextResponse.json({ ok: false, error: "Couldn't save your message." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Google Sheets request failed:", err);
    return NextResponse.json({ ok: false, error: "Couldn't save your message." }, { status: 502 });
  }
}
