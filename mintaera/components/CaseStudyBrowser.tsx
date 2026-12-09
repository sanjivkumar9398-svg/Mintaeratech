"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { CaseStudy } from "@/content/caseStudies";

const tints = [
  "linear-gradient(180deg, rgba(20,64,58,.55) 0%, rgba(11,36,32,.92) 70%, #0B2420 100%)",
  "linear-gradient(180deg, rgba(14,156,142,.35) 0%, rgba(11,36,32,.9) 70%, #0B2420 100%)",
  "linear-gradient(180deg, rgba(77,184,170,.3) 0%, rgba(11,36,32,.9) 70%, #0B2420 100%)",
  "linear-gradient(180deg, rgba(9,106,97,.45) 0%, rgba(11,36,32,.92) 70%, #0B2420 100%)",
];

/** Filterable, searchable case study grid (SolveJet-style). */
export default function CaseStudyBrowser({ items }: { items: CaseStudy[] }) {
  const [industry, setIndustry] = useState("All");
  const [service, setService] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const industries = useMemo(() => Array.from(new Set(items.map((c) => c.industry))).sort(), [items]);
  const services = useMemo(() => Array.from(new Set(items.map((c) => c.service))).sort(), [items]);

  const shown = items.filter((c) => {
    if (industry !== "All" && c.industry !== industry) return false;
    if (service !== "All" && c.service !== service) return false;
    const q = query.trim().toLowerCase();
    if (q && !`${c.title} ${c.summary} ${c.industry} ${c.service}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const chip = (active: boolean, big: boolean) =>
    `rounded-full border transition-all duration-200 ${big ? "px-5 py-2.5 text-[15px]" : "px-4 py-2 text-sm"} ${
      active
        ? big
          ? "border-ink bg-ink text-white"
          : "border-ink/10 bg-ink/[0.07] text-ink"
        : "border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink"
    }`;

  return (
    <div>
      {/* filters */}
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-wrap gap-2.5">
          {["All", ...industries].map((i) => (
            <button key={i} onClick={() => setIndustry(i)} className={chip(industry === i, true)}>
              {i === "All" ? "All industries" : i}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? "w-56 opacity-100 sm:w-64" : "w-0 opacity-0"}`}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search case studies…"
              aria-label="Search case studies"
              className="w-full rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <button
            onClick={() => {
              if (searchOpen) setQuery("");
              setSearchOpen(!searchOpen);
            }}
            aria-label={searchOpen ? "Close search" : "Search"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition hover:border-brand hover:text-brand"
          >
            {searchOpen ? <X size={17} /> : <Search size={17} />}
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...services].map((s) => (
          <button key={s} onClick={() => setService(s)} className={chip(service === s, false)}>
            {s === "All" ? "All services" : s}
          </button>
        ))}
      </div>
      <p className="mt-6 text-[15px] font-light text-ink/45">
        {shown.length} {shown.length === 1 ? "result" : "results"}
      </p>

      {/* grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => {
          const i = items.indexOf(c);
          return (
            <a
              key={c.slug}
              href={`/case-studies/${c.slug}/`}
              className="group relative flex h-[440px] flex-col overflow-hidden rounded-2xl bg-ink-900 text-white shadow-[0_20px_50px_-25px_rgba(11,36,32,.5)] transition-transform duration-500 hover:-translate-y-1.5 md:h-[480px]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${c.image})` }}
              />
              <div className="absolute inset-0" style={{ background: tints[i % tints.length] }} />
              <div className="relative flex h-full flex-col p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.1em] text-white/60">
                    {c.industry} <span className="mx-1 text-white/30">·</span>
                    <span className="normal-case tracking-normal">{c.service}</span>
                  </p>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="mt-auto">
                  <p className="text-6xl font-light leading-none tracking-tight md:text-7xl">{c.metrics[0].value}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.08em] text-brand-300/80">{c.metrics[0].label}</p>
                  <div className="my-6 h-px w-full bg-white/15" />
                  <h3 className="line-clamp-2 text-lg font-light leading-snug text-white/90 md:text-xl">{c.title}</h3>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {shown.length === 0 && (
        <div className="mt-12 rounded-2xl border border-dashed border-line p-12 text-center">
          <p className="text-lg font-light text-ink">No case studies match those filters.</p>
          <button
            onClick={() => {
              setIndustry("All");
              setService("All");
              setQuery("");
            }}
            className="mt-4 text-sm text-brand"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
