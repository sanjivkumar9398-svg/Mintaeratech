import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import CaseStudyBrowser from "@/components/CaseStudyBrowser";
import { caseStudies } from "@/content/caseStudies";

export const metadata: Metadata = pageMeta({
  title: "Case Studies: AI, Power BI & Staff Augmentation",
  description: "Real results from Mintaera projects: AI vehicle damage detection that settles insurance claims in minutes, faster bank BI, 40-50% less data effort and 2.3x sprint velocity.",
  path: "/case-studies/",
  keywords: ["software case studies","AI case study insurance","Power BI case study","Azure data platform case study","staff augmentation case study"],
});

export default function CaseStudiesPage() {
  const featured = caseStudies.slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Case Studies", path: "/case-studies/" }])} />
      {/* Hero: light brand fade (white → mint → teal), big headline + featured results */}
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 88% 10%, rgba(14,156,142,.28), transparent 55%), radial-gradient(ellipse at 70% 90%, rgba(127,207,196,.35), transparent 60%), linear-gradient(115deg, #FFFFFF 0%, #F6FBFA 35%, #E3F4F1 65%, #C9EBE5 100%)",
          }}
        />
        {/* faint rising bars from the Mintaera banner */}
        <div className="pointer-events-none absolute bottom-0 right-[2%] hidden h-[48%] w-[22%] items-end gap-[3%] opacity-[0.16] lg:flex" aria-hidden>
          {[22, 40, 58, 76, 94].map((h, i) => (
            <div key={h} className="flex-1 rounded-t-lg bg-brand animate-grow" style={{ height: `${h}%`, opacity: 0.35 + i * 0.16, animationDelay: `${200 + i * 120}ms` }} />
          ))}
        </div>

        <div className="container relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs text-ink/45">
            <a href="/" className="transition hover:text-brand">Home</a>
            <ChevronRight size={12} />
            <span className="text-ink/70">Case Studies</span>
          </nav>
          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-ink/60" />
            <p className="text-sm uppercase tracking-[0.2em] text-ink/60">Client work</p>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
            <h1 className="text-4xl font-light leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[52px] xl:text-[60px]">
              Problems solved.
              <span className="mt-1 block text-brand">Numbers that prove it.</span>
            </h1>
            <p className="max-w-md text-lg font-light leading-relaxed text-ink/60 lg:pb-4">
              Every engagement starts with a defined problem. Every result is measured after go-live, not estimated or projected.
            </p>
          </div>

          {/* featured strip */}
          <div className="mt-16 grid overflow-hidden rounded-2xl border border-white/80 shadow-[0_30px_60px_-35px_rgba(11,36,32,.35)] backdrop-blur-md md:grid-cols-3">
            {featured.map((c, i) => (
              <Reveal key={c.slug} delay={i * 100} className={`${i ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
                <a
                  href={`/case-studies/${c.slug}/`}
                  className={`group flex h-full flex-col p-8 transition-colors duration-300 hover:bg-white md:p-10 ${i === 0 ? "bg-white/90" : "bg-white/60"}`}
                >
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-ink/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {c.industry} <span className="text-ink/25">·</span>
                    <span className="normal-case tracking-normal text-ink/45">{c.service}</span>
                  </p>
                  <p className="mt-8 text-4xl font-light tracking-tight text-ink md:text-5xl">{c.metrics[0].value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.08em] text-brand">{c.metrics[0].label}</p>
                  <p className="mt-6 line-clamp-2 flex-1 text-[15px] font-light leading-relaxed text-ink/75">{c.title}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand">
                    Read case study <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* All case studies with filters */}
      <section className="bg-white py-20 md:py-24">
        <div className="container">
          <CaseStudyBrowser items={caseStudies} />
        </div>
      </section>

      <CtaBand title="Have a problem like these?" accent="Let’s solve it together." />
    </>
  );
}
