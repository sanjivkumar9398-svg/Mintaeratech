"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { site } from "@/content/site";

/**
 * Contact form. Sends each lead to /api/lead, which saves it to the leads Google Sheet
 * (see README.md → "Contact form → Google Sheets"). If saving fails, the visitor is
 * offered a one-click email instead, so no lead is lost.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mailto, setMailto] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  useEffect(() => {
    const n = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    setMinDate(n.toISOString().slice(0, 10) + "T00:00"); // from today; midnight keeps the 15-minute steps on :00/:15/:30/:45
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "");

    // Where the lead came from: the page, plus any utm_ tags or referrer
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign"].map((k) => params.get(k)).filter(Boolean).join(" / ");
    const source = utm || (document.referrer && !document.referrer.includes(window.location.host) ? document.referrer : "Direct");

    // Optional preferred call time, shown with the visitor's own time zone (e.g. "Thu, 11 Dec 2026, 3:30 pm (Asia/Kolkata, GMT+5:30)")
    const preferredRaw = get("preferred");
    let preferred = "";
    if (preferredRaw) {
      const when = new Date(preferredRaw);
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "local time";
      const offset = new Intl.DateTimeFormat("en-GB", { timeZoneName: "shortOffset" }).formatToParts(when).find((x) => x.type === "timeZoneName")?.value ?? "";
      preferred = `${when.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true })} (${tz}${offset ? `, ${offset}` : ""})`;
    }

    const body = `Name: ${get("name")}\nEmail: ${get("email")}\nCompany: ${get("company") || "-"}${preferred ? `\nPreferred call time: ${preferred}` : ""}\n\n${get("message")}`;
    setMailto(`mailto:${site.email}?subject=${encodeURIComponent("New enquiry from " + get("name"))}&body=${encodeURIComponent(body)}`);

    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          company: get("company"),
          message: get("message"),
          preferred,
          website: get("website"), // honeypot
          page: window.location.pathname,
          source,
        }),
      });
      const out = await res.json().catch(() => null);
      if (!res.ok || !out?.ok) throw new Error(out?.error || "Something went wrong.");
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

  if (sent) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink">
        <CheckCircle2 size={48} className="text-brand" strokeWidth={1.4} />
        <h3 className="mt-5 text-2xl font-light">Thanks, we’ll be in touch.</h3>
        <p className="mt-2 text-sm text-ink/55">Expect a reply within one business day.</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm text-brand">Send another message</button>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} className="relative scroll-mt-28 rounded-3xl bg-white p-7 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.5)] md:p-10">
      <h3 className="text-2xl font-light">Tell us about your project</h3>
      <p className="mt-1 text-sm text-ink/50">It takes less than a minute.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Full name *</span>
          <input name="name" required className={field} placeholder="Jane Doe" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Work email *</span>
          <input name="email" type="email" required className={field} placeholder="jane@company.com" />
        </label>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Company (optional)</span>
          <input name="company" className={field} placeholder="Company name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Preferred call date &amp; time (optional)</span>
          <input name="preferred" type="datetime-local" min={minDate} step={900} className={`${field} [color-scheme:light]`} aria-describedby="preferred-hint" />
          <span id="preferred-hint" className="mt-1.5 block text-[11px] text-ink/40">Your local time. We’ll confirm by email.</span>
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs text-ink/60">What are you building? *</span>
        <textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="A few lines about your goals, timeline and budget…" />
      </label>
      {/* honeypot: hidden from people, bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Sorry, we couldn’t send that. <a href={mailto} className="font-medium underline">Email it to us instead</a> or write to {site.email}.
        </p>
      )}
      <button type="submit" disabled={sending} className="btn-primary mt-6 w-full !py-4 disabled:cursor-wait disabled:opacity-70">
        {sending ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Message <ArrowRight size={16} />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-ink/40">We’ll never share your details.</p>
    </form>
  );
}
