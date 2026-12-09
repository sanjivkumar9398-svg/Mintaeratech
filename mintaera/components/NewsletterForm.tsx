"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

/** Newsletter signup (underline style). Connect to Mailchimp/ConvertKit/etc. in onSubmit. */
export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <p className="flex items-center gap-2 border-b border-white/20 py-3 text-sm text-brand-300">
        <Check size={16} /> Thanks, you’re on the list.
      </p>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="group flex items-center border-b border-white/20 transition-colors focus-within:border-brand-300"
    >
      <input
        type="email"
        required
        placeholder="your@company.com"
        aria-label="Email address"
        className="min-w-0 flex-1 bg-transparent py-3 text-sm font-light text-white outline-none placeholder:text-white/30"
      />
      <button aria-label="Subscribe" className="p-2 text-white/50 transition hover:translate-x-1 hover:text-brand-300">
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
