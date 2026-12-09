import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/caseStudies";

const fallbacks = [
  "linear-gradient(135deg,#0B2420 0%,#0F3B35 50%,#0E9C8E 100%)",
  "linear-gradient(135deg,#0F2E29 0%,#096A61 55%,#4DB8AA 100%)",
  "linear-gradient(135deg,#14403A 0%,#0B8478 55%,#7FCFC4 100%)",
  "linear-gradient(135deg,#0B2420 0%,#14403A 50%,#0B8478 100%)",
];

/** Full-photo case study card (photo + teal fade + metrics + title). */
export default function CaseCard({ c, i, compact = false }: { c: CaseStudy; i: number; compact?: boolean }) {
  return (
    <a href={`/case-studies/${c.slug}/`} className={`group relative block overflow-hidden ${compact ? "h-[340px]" : "h-[360px] md:h-[360px]"}`}>
      {/* photo (falls back to a teal gradient if the image file is missing) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${c.image}), ${fallbacks[i % 4]}` }}
      />
      <div className="absolute inset-0 bg-[#0B2420]/70 transition-colors duration-500 group-hover:bg-[#0B2420]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2420]/80 via-transparent to-[#0B2420]/20" />

      <div className={`relative flex h-full flex-col text-white ${compact ? "p-7" : "p-7 md:px-12 md:py-10"}`}>
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.06em] text-white/75">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
          {c.industry} <span className="text-white/35">·</span> {c.service}
        </p>
        <div className={`mt-7 grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>
          {(compact ? c.metrics.slice(0, 1) : c.metrics).map((m) => (
            <div key={m.label}>
              <p className="font-num text-4xl font-extralight leading-none tracking-[-0.04em] text-white md:text-5xl">{m.value}</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.06em] text-white/60">{m.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-7 h-px w-full bg-white/15" />
        <h3 className="mt-6 max-w-lg text-base font-light leading-snug text-white/90 md:text-[17px]">{c.title}</h3>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm text-brand-300">
          Read case study
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </a>
  );
}
